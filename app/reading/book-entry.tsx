"use client";

import { useState } from "react";
import type { Book } from "@/lib/reading";

const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const formatDate = (date: string) => day.format(new Date(date)).toLowerCase();

/** Pages per drawn leaf, so a novel and a doorstop both fit the panel. */
const leafSize = (pages: number) => (pages <= 200 ? 2 : pages <= 600 ? 5 : 10);

export function Leaves({ pages, sessions = [], active = null, finished = false }: { pages: number; finished?: boolean; sessions?: Book["sessions"]; active?: number | null }) {
  const size = leafSize(pages);
  return (
    <div className="rd-leaves" aria-hidden="true">
      {Array.from({ length: Math.ceil(pages / size) }, (_, i) => {
        const from = i * size + 1;
        const to = from + size - 1;
        const inside = (s: Book["sessions"][number]) => s.from <= to && s.to >= from;
        const on = active !== null && inside(sessions[active]);
        const state = on ? "on" : finished || sessions.some(inside) ? (active === null ? "read" : "dim") : undefined;
        return <span key={i} data-state={state} />;
      })}
    </div>
  );
}

export function BookEntry({ book }: { book: Book }) {
  const [active, setActive] = useState<number | null>(null);
  const read = Math.min(book.pages, Math.max(0, ...book.sessions.map((s) => s.to)));
  const log = book.sessions.map((s, i) => ({ ...s, i })).sort((a, b) => a.date.localeCompare(b.date) || a.from - b.from);
  const finished = book.status === "finished";
  const shown = active === null ? null : book.sessions[active];

  return (
    <article className="rd-book">
      <h2 className="rd-h2">{book.title}</h2>
      <p className="rd-text">
        by {book.author}. {finished ? "finished." : book.status === "paused" ? "on pause for now." : "reading it now."} {book.verdict}
      </p>
      <div className="rd-split">
        <div className="rd-panel">
          <div className="rd-panel-head">
            <span>each sheet is {leafSize(book.pages)} pages</span>
            <span>{shown ? `pages ${shown.from} to ${shown.to}` : finished ? `all ${book.pages} pages` : `page ${read} of ${book.pages}`}</span>
          </div>
          <Leaves pages={book.pages} sessions={book.sessions} active={active} finished={finished} />
        </div>
        {log.length > 0 && (
          <div className="rd-side">
            <p className="rd-small">pick a session to see its pages</p>
            <ol className="rd-log">
              {log.map((s, n) => (
                <li key={s.i}>
                  <button type="button" aria-pressed={active === s.i} onClick={() => setActive(active === s.i ? null : s.i)}>
                    <span className="rd-n">{n + 1}</span>
                    <span>
                      {s.note ?? `pages ${s.from} to ${s.to}`}
                      <span className="rd-when">
                        {s.note ? `pages ${s.from} to ${s.to}, ` : ""}
                        {formatDate(s.date)}
                        {s.minutes ? `, ${s.minutes} min` : ""}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </article>
  );
}
