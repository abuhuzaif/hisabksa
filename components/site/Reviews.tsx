// Destination: components/site/Reviews.tsx
// Customer reviews + suggestions box, shown above the footer on every page.
//  - Reviews  → Firestore "siteReviews" (status "pending"; shown only after an admin approves).
//  - Suggestions → Firestore "siteSuggestions" (private: only admins can read them).
// Reviews load only when this box scrolls into view, to keep Firestore reads low.
// When an admin is signed in (footer "Admin login"), pending reviews and the latest
// suggestions appear here with Approve / Delete buttons.
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
  type Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/lib/useAuth";
import type { Locale } from "@/lib/i18n";
import { COMMUNITY } from "@/lib/i18n/community";
import styles from "./community.module.css";

const ADMIN_EMAILS = [
  "myksaconnect@gmail.com",
  "abuman.moa@gmail.com",
  "abuhuzaif@gmail.com",
  "hydcart1@gmail.com",
];
const LAST_KEY = "hisaab_review_last";

type Review = {
  id: string;
  name: string;
  city: string;
  rating: number;
  message: string;
  lang: string;
  at: number;
};
type Suggestion = {
  id: string;
  message: string;
  contact: string;
  lang: string;
  at: number;
};

const toMs = (t: unknown) => (t as Timestamp | null)?.toMillis?.() ?? 0;

function toReview(id: string, d: Record<string, unknown>): Review {
  return {
    id,
    name: String(d.name ?? ""),
    city: String(d.city ?? ""),
    rating: Number(d.rating ?? 0),
    message: String(d.message ?? ""),
    lang: String(d.lang ?? ""),
    at: toMs(d.createdAt),
  };
}

async function fetchPublic(): Promise<Review[]> {
  try {
    const snap = await getDocs(
      query(
        collection(db, "siteReviews"),
        where("status", "==", "approved"),
        limit(30),
      ),
    );
    return snap.docs
      .map((d) => toReview(d.id, d.data()))
      .sort((a, b) => b.at - a.at);
  } catch {
    return [];
  }
}

async function fetchAdmin(): Promise<{
  pending: Review[];
  suggestions: Suggestion[];
} | null> {
  try {
    const p = await getDocs(
      query(
        collection(db, "siteReviews"),
        where("status", "==", "pending"),
        limit(50),
      ),
    );
    const s = await getDocs(
      query(
        collection(db, "siteSuggestions"),
        orderBy("createdAt", "desc"),
        limit(20),
      ),
    );
    return {
      pending: p.docs
        .map((d) => toReview(d.id, d.data()))
        .sort((a, b) => b.at - a.at),
      suggestions: s.docs.map((d) => {
        const x = d.data();
        return {
          id: d.id,
          message: String(x.message ?? ""),
          contact: String(x.contact ?? ""),
          lang: String(x.lang ?? ""),
          at: toMs(x.createdAt),
        };
      }),
    };
  } catch {
    return null; // not an admin in the rules, or offline
  }
}

function Stars({ n, label }: { n: number; label: string }) {
  return (
    <span className={styles.stars} role="img" aria-label={label} dir="ltr">
      {"★★★★★".slice(0, n)}
      <span className={styles.starsOff}>{"★★★★★".slice(n)}</span>
    </span>
  );
}

export default function Reviews({ lang }: { lang: Locale }) {
  const c = COMMUNITY[lang];
  const { user } = useAuth();
  const isAdmin =
    !!user?.email && ADMIN_EMAILS.includes(user.email.toLowerCase());

  const boxRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [reviews, setReviews] = useState<Review[] | null>(null);
  const [pending, setPending] = useState<Review[]>([]);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);

  const [tab, setTab] = useState<"none" | "review" | "suggest">("none");
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [trap, setTrap] = useState(""); // hidden field: bots fill it, people don't
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );
  const [note, setNote] = useState("");

  const dateFmt = new Intl.DateTimeFormat(
    lang === "en" ? "en-GB" : lang === "ar" ? "ar-SA-u-ca-gregory" : "ur-PK",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    },
  );

  const loadPublic = useCallback(async () => {
    setReviews(await fetchPublic());
  }, []);

  const loadAdmin = useCallback(async () => {
    const r = await fetchAdmin();
    if (r) {
      setPending(r.pending);
      setSuggestions(r.suggestions);
    }
  }, []);

  // Load approved reviews once the box is close to the screen.
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    let live = true;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        setVisible(true);
        fetchPublic().then((list) => live && setReviews(list));
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => {
      live = false;
      io.disconnect();
    };
  }, []);

  // Admin signed in: also load pending reviews and suggestions.
  useEffect(() => {
    if (!visible || !isAdmin) return;
    let live = true;
    fetchAdmin().then((r) => {
      if (live && r) {
        setPending(r.pending);
        setSuggestions(r.suggestions);
      }
    });
    return () => {
      live = false;
    };
  }, [visible, isAdmin]);

  function openTab(t: "review" | "suggest") {
    setTab((cur) => (cur === t ? "none" : t));
    setState("idle");
    setNote("");
  }

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setNote("");
    if (trap) return setState("done");
    const text = message.trim();
    if (tab === "review") {
      if (name.trim().length < 2) return setNote(c.needName);
      if (rating < 1) return setNote(c.needRating);
    }
    if (text.length < 10) return setNote(c.tooShort);
    try {
      const last = Number(localStorage.getItem(LAST_KEY) || 0);
      if (Date.now() - last < 60_000) return setNote(c.wait);
    } catch {
      /* storage not available */
    }
    setState("sending");
    try {
      if (tab === "review") {
        await addDoc(collection(db, "siteReviews"), {
          lang,
          name: name.trim().slice(0, 40),
          city: city.trim().slice(0, 40),
          rating,
          message: text.slice(0, 600),
          status: "pending",
          createdAt: serverTimestamp(),
        });
      } else {
        await addDoc(collection(db, "siteSuggestions"), {
          lang,
          message: text.slice(0, 1000),
          contact: contact.trim().slice(0, 100),
          status: "new",
          createdAt: serverTimestamp(),
        });
      }
      try {
        localStorage.setItem(LAST_KEY, String(Date.now()));
      } catch {
        /* ignore */
      }
      setMessage("");
      setRating(0);
      setState("done");
      if (isAdmin) loadAdmin();
    } catch {
      setState("error");
    }
  }

  async function approve(id: string) {
    await updateDoc(doc(db, "siteReviews", id), { status: "approved" });
    await Promise.all([loadAdmin(), loadPublic()]);
  }

  async function removeReview(id: string) {
    await deleteDoc(doc(db, "siteReviews", id));
    await Promise.all([loadAdmin(), loadPublic()]);
  }

  async function removeSuggestion(id: string) {
    await deleteDoc(doc(db, "siteSuggestions", id));
    await loadAdmin();
  }

  const starLabel = (n: number) => c.stars.replace("{n}", String(n));

  return (
    <section
      ref={boxRef}
      className={styles.reviews}
      aria-labelledby="reviews-title"
    >
      <div className={styles.inner}>
        <span className={styles.badge}>{c.revBadge}</span>
        <h2 id="reviews-title" className={styles.h2}>
          {c.revTitle}
        </h2>
        <p className={styles.lead}>{c.revText}</p>

        {reviews === null ? (
          <p className={styles.muted}>{c.revLoading}</p>
        ) : reviews.length === 0 ? (
          <p className={styles.empty}>💬 {c.revEmpty}</p>
        ) : (
          <ul className={styles.revList}>
            {reviews.map((r) => (
              <li key={r.id} className={styles.revCard}>
                <Stars n={r.rating} label={starLabel(r.rating)} />
                <p dir="auto">“{r.message}”</p>
                <span className={styles.who} dir="auto">
                  <b>{r.name}</b>
                  {r.city ? ` · ${r.city}` : ""}
                  {r.at ? ` · ${dateFmt.format(r.at)}` : ""}
                </span>
              </li>
            ))}
          </ul>
        )}

        <div className={styles.tabs}>
          <button
            type="button"
            className={tab === "review" ? styles.tabOn : styles.tab}
            aria-expanded={tab === "review"}
            onClick={() => openTab("review")}
          >
            {c.tabReview}
          </button>
          <button
            type="button"
            className={tab === "suggest" ? styles.tabOn : styles.tab}
            aria-expanded={tab === "suggest"}
            onClick={() => openTab("suggest")}
          >
            {c.tabSuggest}
          </button>
        </div>

        {tab !== "none" && (
          <div className={styles.formBox}>
            {state === "done" ? (
              <p className={styles.ok}>
                ✅ {tab === "review" ? c.reviewThanks : c.suggestThanks}
              </p>
            ) : (
              <form onSubmit={send} noValidate>
                {tab === "review" && (
                  <>
                    <div className={styles.row2}>
                      <label>
                        <span>{c.name}</span>
                        <input
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          maxLength={40}
                          autoComplete="name"
                        />
                      </label>
                      <label>
                        <span>{c.city}</span>
                        <input
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          maxLength={40}
                        />
                      </label>
                    </div>
                    <fieldset className={styles.rate}>
                      <legend>{c.rating}</legend>
                      <div dir="ltr">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button
                            key={n}
                            type="button"
                            className={
                              n <= rating ? styles.starOn : styles.starBtn
                            }
                            aria-label={starLabel(n)}
                            aria-pressed={n === rating}
                            onClick={() => setRating(n)}
                          >
                            ★
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  </>
                )}
                <label>
                  <span>{tab === "review" ? c.reviewMsg : c.suggestMsg}</span>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    maxLength={tab === "review" ? 600 : 1000}
                    placeholder={tab === "review" ? c.reviewPh : c.suggestPh}
                  />
                </label>
                {tab === "suggest" && (
                  <label>
                    <span>{c.contact}</span>
                    <input
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      maxLength={100}
                    />
                  </label>
                )}
                <input
                  className={styles.trap}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                />
                {tab === "review" && (
                  <p className={styles.muted}>{c.moderation}</p>
                )}
                {note && <p className={styles.noteMsg}>{note}</p>}
                {state === "error" && <p className={styles.err}>{c.error}</p>}
                <button
                  type="submit"
                  className={styles.sendBtn}
                  disabled={state === "sending"}
                >
                  {state === "sending" ? c.sending : c.send}
                </button>
              </form>
            )}
          </div>
        )}

        {isAdmin && (
          <div className={styles.admin}>
            <h3>🛠 {c.adminPending}</h3>
            {pending.length === 0 ? (
              <p className={styles.muted}>{c.adminNone}</p>
            ) : (
              <ul>
                {pending.map((r) => (
                  <li key={r.id}>
                    <Stars n={r.rating} label={starLabel(r.rating)} />{" "}
                    <b dir="auto">{r.name}</b> {r.city && `· ${r.city}`} ·{" "}
                    {r.lang}
                    <p dir="auto">{r.message}</p>
                    <button type="button" onClick={() => approve(r.id)}>
                      ✅ {c.approve}
                    </button>{" "}
                    <button
                      type="button"
                      className={styles.del}
                      onClick={() => removeReview(r.id)}
                    >
                      🗑 {c.remove}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <h3>💡 {c.adminSuggestions}</h3>
            {suggestions.length === 0 ? (
              <p className={styles.muted}>{c.adminNone}</p>
            ) : (
              <ul>
                {suggestions.map((s) => (
                  <li key={s.id}>
                    <small>
                      {s.at ? dateFmt.format(s.at) : ""} · {s.lang}
                      {s.contact ? ` · ${s.contact}` : ""}
                    </small>
                    <p dir="auto">{s.message}</p>
                    <button
                      type="button"
                      className={styles.del}
                      onClick={() => removeSuggestion(s.id)}
                    >
                      🗑 {c.remove}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
