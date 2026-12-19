// Destination: components/guide/ReportIssue.tsx
// "Is something wrong or outdated?" — readers send a short report.
// Saved to Firestore collection guideReports (only admins can read it; see firestore rules).
'use client';

import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import styles from './report.module.css';

type Labels = {
  reportButton: string;
  reportTitle: string;
  reportText: string;
  reportPlaceholder: string;
  reportContact: string;
  reportSend: string;
  reportSending: string;
  reportThanks: string;
  reportError: string;
  reportTooShort: string;
  reportWait: string;
};

const LAST_KEY = 'hisaab_report_last';

export default function ReportIssue({ lang, slug, labels }: { lang: string; slug: string; labels: Labels }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [contact, setContact] = useState('');
  const [trap, setTrap] = useState(''); // hidden field — bots fill it, people don't
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [note, setNote] = useState('');

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setNote('');
    if (trap) return setState('done');
    const text = message.trim();
    if (text.length < 10) return setNote(labels.reportTooShort);
    try {
      const last = Number(localStorage.getItem(LAST_KEY) || 0);
      if (Date.now() - last < 60_000) return setNote(labels.reportWait);
    } catch {
      /* storage not available — ignore */
    }
    setState('sending');
    try {
      await addDoc(collection(db, 'guideReports'), {
        lang,
        slug,
        message: text.slice(0, 1000),
        contact: contact.trim().slice(0, 100),
        status: 'new',
        createdAt: serverTimestamp(),
      });
      try {
        localStorage.setItem(LAST_KEY, String(Date.now()));
      } catch {
        /* ignore */
      }
      setState('done');
    } catch {
      setState('error');
    }
  }

  if (!open) {
    return (
      <button type="button" className={styles.openBtn} onClick={() => setOpen(true)}>
        {labels.reportButton}
      </button>
    );
  }

  return (
    <section className={styles.box}>
      <h2>{labels.reportTitle}</h2>
      {state === 'done' ? (
        <p className={styles.ok}>✅ {labels.reportThanks}</p>
      ) : (
        <form onSubmit={send}>
          <p>{labels.reportText}</p>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={labels.reportPlaceholder}
            maxLength={1000}
            rows={4}
            required
          />
          <input
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder={labels.reportContact}
            maxLength={100}
          />
          <input
            className={styles.trap}
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          {note && <p className={styles.note}>{note}</p>}
          {state === 'error' && <p className={styles.err}>{labels.reportError}</p>}
          <button type="submit" disabled={state === 'sending'}>
            {state === 'sending' ? labels.reportSending : labels.reportSend}
          </button>
        </form>
      )}
    </section>
  );
}
