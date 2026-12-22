// Destination: components/tax/TaxCalculatorClient.tsx
// Saudi Arabia Business Tax Calculator — multilingual (text comes from lib/i18n/*).
// Shared admin switch: Firestore siteSettings/taxCalculator { isPublic }.
// The switch itself is on myksaconnect.com; here admins can only preview while it is hidden.
"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { fill } from "@/lib/i18n/fill";
import type { CalcDict, BusinessKey } from "@/lib/i18n/en";
import styles from "./tax.module.css";

const ADMIN_EMAILS = [
  "myksaconnect@gmail.com",
  "abuman.moa@gmail.com",
  "abuhuzaif@gmail.com",
];

const INCOME_TAX_RATE = 0.2; // on non-Saudi / non-GCC share of profit
const ZAKAT_RATE = 0.025; // on Saudi / GCC share of the Zakat base
const VAT_RATE = 0.15;
const VAT_MANDATORY = 375_000;
const VAT_VOLUNTARY = 187_500;

type VatKind = "standard" | "zero" | "mixed" | "exempt";

// Order shown in the dropdown, and each type's VAT treatment.
const BUSINESS_TYPES: { key: BusinessKey; kind: VatKind }[] = [
  { key: "general", kind: "standard" },
  { key: "grocery", kind: "standard" },
  { key: "restaurant", kind: "standard" },
  { key: "services", kind: "standard" },
  { key: "transportLocal", kind: "standard" },
  { key: "transportIntl", kind: "zero" },
  { key: "export", kind: "zero" },
  { key: "pharmacy", kind: "mixed" },
  { key: "residentialRent", kind: "exempt" },
];

const OFFICIAL_LINKS = [
  "https://misa.gov.sa",
  "https://business.sa",
  "https://mc.gov.sa",
  "https://zatca.gov.sa",
  "https://www.gosi.gov.sa",
  "https://qiwa.sa",
];

const fmt = (n: number) =>
  n.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

// Accepts Western, Arabic-Indic (٠-٩) and Urdu/Persian (۰-۹) digits, and Arabic separators.
const num = (s: string) => {
  const western = s
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٬,\s]/g, "")
    .replace(/٫/g, ".");
  const v = parseFloat(western);
  return Number.isFinite(v) ? v : 0;
};

export default function TaxCalculatorClient({
  calc,
  faq,
  initialPublic = false,
  hiddenFallback,
}: {
  calc: CalcDict;
  faq: { q: string; a: string }[];
  initialPublic?: boolean;
  /** Shown to non-admins while the calculator is hidden (e.g. a "Coming soon" page). */
  hiddenFallback?: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  // When the server already knows the page is public, render it straight away
  // (server-side HTML = good for Google). Otherwise wait for the live check.
  const [isPublic, setIsPublic] = useState<boolean | null>(
    initialPublic ? true : null,
  );

  const isAdmin =
    !!user?.email && ADMIN_EMAILS.includes(user.email.toLowerCase());

  useEffect(
    () =>
      onAuthStateChanged(auth, (u) => {
        setUser(u);
        setAuthReady(true);
      }),
    [],
  );

  useEffect(
    () =>
      onSnapshot(
        doc(db, "siteSettings", "taxCalculator"),
        (snap) => setIsPublic(snap.exists() && snap.data()?.isPublic === true),
        () => setIsPublic(false), // on any error keep the page hidden
      ),
    [],
  );

  if (isPublic === null || (isPublic === false && !authReady)) {
    return <div className={styles.loading}>…</div>;
  }

  if (!isPublic && !isAdmin) return <>{hiddenFallback ?? null}</>;

  return (
    <main className={styles.wrap}>
      <Calculator calc={calc} faq={faq} />
    </main>
  );
}

function Calculator({
  calc,
  faq,
}: {
  calc: CalcDict;
  faq: { q: string; a: string }[];
}) {
  const [sales, setSales] = useState("");
  const [expenses, setExpenses] = useState("");
  const [vatPurchases, setVatPurchases] = useState("");
  const [foreignPct, setForeignPct] = useState("100");
  const [zakatBase, setZakatBase] = useState("");
  const [registered, setRegistered] = useState(false);
  const [businessType, setBusinessType] = useState<BusinessKey>("general");
  const [zeroPct, setZeroPct] = useState("60");

  const kind =
    BUSINESS_TYPES.find((b) => b.key === businessType)?.kind ?? "standard";
  const money = (v: number) => fill(calc.money, { v: fmt(v) });
  const R = calc.results;

  const r = useMemo(() => {
    const s = Math.max(0, num(sales));
    const e = Math.max(0, num(expenses));
    const p = Math.max(0, num(vatPurchases));
    const foreign = Math.min(100, Math.max(0, num(foreignPct)));
    const saudi = 100 - foreign;
    const zb = Math.max(0, num(zakatBase));
    const zp = Math.min(100, Math.max(0, num(zeroPct))) / 100;

    const netProfit = s - e;
    const incomeTax =
      netProfit > 0 ? netProfit * (foreign / 100) * INCOME_TAX_RATE : 0;
    const zakat = saudi > 0 ? zb * (saudi / 100) * ZAKAT_RATE : 0;

    const standardSales =
      kind === "standard" ? s : kind === "mixed" ? s * (1 - zp) : 0;

    let vatStatus:
      "mandatory" | "voluntary" | "notEligible" | "zeroOptional" | "exempt";
    if (kind === "exempt") vatStatus = "exempt";
    else if (s > VAT_MANDATORY)
      vatStatus = kind === "zero" ? "zeroOptional" : "mandatory";
    else if (s > VAT_VOLUNTARY) vatStatus = "voluntary";
    else vatStatus = "notEligible";

    const vatRegistered =
      vatStatus === "mandatory" ||
      ((vatStatus === "voluntary" || vatStatus === "zeroOptional") &&
        registered);
    const outputVat = vatRegistered ? standardSales * VAT_RATE : 0;
    const inputVat = vatRegistered ? p * VAT_RATE : 0;
    const netVat = outputVat - inputVat;
    const unrecoverableVat = kind === "exempt" ? p * VAT_RATE : 0;

    const directTax = incomeTax + zakat;
    const profitAfterTax = netProfit - directTax;
    const effectiveRate = netProfit > 0 ? (directTax / netProfit) * 100 : 0;

    return {
      foreign,
      saudi,
      netProfit,
      incomeTax,
      zakat,
      vatStatus,
      vatRegistered,
      standardSales,
      outputVat,
      inputVat,
      netVat,
      unrecoverableVat,
      directTax,
      profitAfterTax,
      effectiveRate,
    };
  }, [
    sales,
    expenses,
    vatPurchases,
    foreignPct,
    zakatBase,
    registered,
    kind,
    zeroPct,
  ]);

  const badgeClass =
    r.vatStatus === "mandatory"
      ? styles.badgeRed
      : r.vatStatus === "voluntary" || r.vatStatus === "zeroOptional"
        ? styles.badgeGold
        : styles.badgeGrey;

  return (
    <>
      <header className={styles.hero}>
        <h1>{calc.heroTitle}</h1>
        <p>{calc.heroText}</p>
      </header>

      <div className={styles.warning}>
        <strong className={styles.importantLabel}>{calc.warningLabel}</strong>{" "}
        {calc.warningText}
      </div>

      {/* The calculator itself, framed as a tool */}
      <section className={styles.tool} aria-labelledby="tax-tool-title">
        <div className={styles.toolBar}>
          <span className={styles.toolIcon} aria-hidden="true">
            🧮
          </span>
          <div className={styles.toolHead}>
            <h2 id="tax-tool-title">{calc.toolTitle}</h2>
            <p>{calc.toolHint}</p>
          </div>
          <span className={styles.toolBadge}>{calc.toolBadge}</span>
        </div>
        <div className={styles.grid}>
          <div className={styles.card}>
            <h2>{calc.inputsTitle}</h2>

            <label className={styles.field}>
              <span>{calc.businessType}</span>
              <select
                className={styles.select}
                value={businessType}
                onChange={(e) => {
                  setBusinessType(e.target.value as BusinessKey);
                  setRegistered(false);
                }}
              >
                {BUSINESS_TYPES.map((b) => (
                  <option key={b.key} value={b.key}>
                    {calc.types[b.key].label}
                  </option>
                ))}
              </select>
            </label>
            <p className={styles.typeNote}>
              <strong>{calc.kinds[kind]} — </strong>
              {calc.types[businessType].note}
            </p>

            {kind === "mixed" && (
              <NumField
                label={calc.fields.zeroPct}
                value={zeroPct}
                onChange={setZeroPct}
                placeholder="60"
              />
            )}
            <NumField
              label={calc.fields.sales}
              value={sales}
              onChange={setSales}
              placeholder={calc.fields.salesHint}
            />
            <NumField
              label={calc.fields.expenses}
              value={expenses}
              onChange={setExpenses}
              placeholder={calc.fields.expensesHint}
            />
            <NumField
              label={calc.fields.vatPurchases}
              value={vatPurchases}
              onChange={setVatPurchases}
              placeholder={calc.fields.vatPurchasesHint}
            />
            <NumField
              label={calc.fields.foreignPct}
              value={foreignPct}
              onChange={setForeignPct}
              placeholder="100"
              help={fill(calc.fields.saudiShare, { n: fmt(r.saudi) })}
            />
            {r.saudi > 0 && (
              <NumField
                label={calc.fields.zakatBase}
                value={zakatBase}
                onChange={setZakatBase}
                placeholder="300000"
                help={calc.fields.zakatHelp}
              />
            )}

            {(r.vatStatus === "voluntary" ||
              r.vatStatus === "zeroOptional") && (
              <label className={styles.check}>
                <input
                  type="checkbox"
                  checked={registered}
                  onChange={(e) => setRegistered(e.target.checked)}
                />
                <span>{calc.fields.registered}</span>
              </label>
            )}
          </div>

          <div className={styles.card}>
            <h2>{R.title}</h2>

            <Row label={R.netProfit} value={money(r.netProfit)} />
            <Row
              label={fill(R.incomeTax, { n: fmt(r.foreign) })}
              value={money(r.incomeTax)}
            />
            {r.saudi > 0 && (
              <Row
                label={fill(R.zakat, { n: fmt(r.saudi) })}
                value={money(r.zakat)}
              />
            )}
            <Row label={R.total} value={money(r.directTax)} strong />
            <Row label={R.profitAfter} value={money(r.profitAfterTax)} />
            <p className={styles.muted}>
              {fill(R.effective, { n: fmt(r.effectiveRate) })}
            </p>

            <hr className={styles.hr} />

            <h3>
              {R.vatTitle} {R.vatKindShort[kind]}
            </h3>
            <p className={styles.badgeLine}>
              <span className={badgeClass}>{R.status[r.vatStatus]}</span>
            </p>
            {kind === "exempt" ? (
              <>
                <Row label={R.exemptCharged} value={money(0)} />
                <Row
                  label={R.exemptUnrecoverable}
                  value={money(r.unrecoverableVat)}
                  strong
                />
                <p className={styles.muted}>{R.exemptNote}</p>
              </>
            ) : r.vatRegistered ? (
              <>
                {kind === "mixed" && (
                  <Row label={R.mixedStandard} value={money(r.standardSales)} />
                )}
                <Row label={R.output} value={money(r.outputVat)} />
                <Row label={R.input} value={money(-r.inputVat)} />
                <Row
                  label={r.netVat >= 0 ? R.netPayable : R.refundable}
                  value={money(Math.abs(r.netVat))}
                  strong
                />
                <p className={styles.muted}>{R.vatNote}</p>
              </>
            ) : (
              <p className={styles.muted}>{R.noVat}</p>
            )}
          </div>
        </div>
      </section>

      <section className={styles.card}>
        <h2>{calc.how.title}</h2>
        <div className={styles.prose}>
          <p>{calc.how.intro}</p>
          <ul>
            {calc.how.items.map((it) => (
              <li key={it.b}>
                <strong>{it.b}</strong> {it.t}
              </li>
            ))}
          </ul>
          <p>{calc.how.outro}</p>
        </div>
      </section>

      <section className={styles.card}>
        <h2>{calc.steps.title}</h2>
        <ol className={styles.steps}>
          {calc.steps.items.map((it) => (
            <li key={it.b}>
              <strong>{it.b}</strong>
              {it.t}
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.card}>
        <h2>{calc.links.title}</h2>
        <ul className={styles.links}>
          {calc.links.names.map((name, i) => (
            <li key={name}>
              <a
                href={OFFICIAL_LINKS[i]}
                target="_blank"
                rel="noopener noreferrer"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.card}>
        <h2>{calc.faqTitle}</h2>
        <div className={styles.faq}>
          {faq.map((f) => (
            <details key={f.q} className={styles.faqItem}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.disclaimer} role="note">
        <h2 className={styles.disclaimerTitle}>{calc.disclaimer.title}</h2>
        <ul>
          {calc.disclaimer.items.map((item, i) => (
            <li key={item}>
              {i === calc.disclaimer.items.length - 1 ? (
                <strong>{item}</strong>
              ) : (
                item
              )}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function NumField({
  label,
  value,
  onChange,
  placeholder,
  help,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  help?: string;
}) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <input
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {help && <small>{help}</small>}
    </label>
  );
}

function Row({
  label,
  value,
  strong,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className={`${styles.row} ${strong ? styles.rowStrong : ""}`}>
      <span>{label}</span>
      <span className={styles.amount}>{value}</span>
    </div>
  );
}
