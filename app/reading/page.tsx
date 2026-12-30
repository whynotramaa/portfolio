import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { InkDefs } from "@/components/foomato";
import { ThemeToggle, Wordmark } from "@/components/portfolio-shell";
import { books, type Book } from "@/lib/reading";

const description = "what I'm reading, one session at a time.";

// Unlisted: nothing links here, and search engines are asked to skip it.
export const metadata: Metadata = {
  title: "reading · ramaa",
  description,
  robots: { index: false, follow: false },
  alternates: { canonical: "/reading" },
  openGraph: { title: "reading · ramaa", description, url: "/reading", siteName: "ramaa", type: "website" },
  twitter: { card: "summary_large_image", title: "reading · ramaa", description },
};

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const formatDate = (date: string) => day.format(new Date(date)).toLowerCase();

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
const furthest = (book: Book) => Math.min(book.pages, Math.max(0, ...book.sessions.map((s) => s.to)));
const lastRead = (book: Book) => book.sessions.reduce((last, s) => (s.date > last ? s.date : last), "");

const order = { reading: 0, paused: 1, finished: 2 };
const shelf = [...books].sort((a, b) => order[a.status] - order[b.status] || lastRead(b).localeCompare(lastRead(a)));
const sessions = books.flatMap((b) => b.sessions);

function Shelf() {
  return (
    <div className="rd-shelf inked">
      <div className="rd-spines">
        {shelf.map((book, i) => (
          <a
            key={book.title}
            className="rd-spine"
            href={`#book-${i}`}
            style={v({ "--h": book.h, "--tall": `${150 + ((book.title.length * 17) % 50)}px`, "--thick": `${Math.min(64, 34 + book.pages / 25)}px` })}
          >
            <span>{book.title}</span>
          </a>
        ))}
        {!shelf.length && <p className="hand rd-empty">nothing on the shelf yet. first book goes here</p>}
      </div>
      <div className="rd-plank" aria-hidden="true" />
    </div>
  );
}

function BookCard({ book, id }: { book: Book; id: string }) {
  const at = furthest(book);
  const done = book.status === "finished" ? 100 : Math.round((at / book.pages) * 100);
  const log = [...book.sessions].sort((a, b) => b.date.localeCompare(a.date) || b.from - a.from);
  return (
    <article id={id} className="rd-book inked" style={v({ "--h": book.h })}>
      <header>
        <p className="label">
          {book.status} · {book.author}
        </p>
        <h2 className="rd-title">{book.title}</h2>
        {book.verdict && <p className="hand rd-verdict">{book.verdict}</p>}
      </header>
      <div className="rd-progress">
        <svg className="status-bar" viewBox="0 0 200 22" preserveAspectRatio="none" role="img" aria-label={`${done}% read`}>
          <g filter="url(#ink-edge)">
            {done > 0 && <path className="status-fill" d={`M3 4H${3 + done * 1.94}V18H4Z`} />}
            <path className="status-track" d="M3 4 197 3 196 18 4 18Z" />
          </g>
        </svg>
        <span className="label">{book.status === "finished" ? `all ${book.pages} pages` : `page ${at} of ${book.pages}`}</span>
      </div>
      {log.length > 0 && (
        <ol className="rd-log">
          {log.map((s) => (
            <li key={`${s.date}-${s.from}`}>
              <time className="label" dateTime={s.date}>
                {formatDate(s.date)}
              </time>
              <div>
                <p className="label">
                  pages {s.from} to {s.to}
                  {s.minutes ? ` · ${s.minutes} min` : ""}
                </p>
                {s.note && <p className="rd-note">{s.note}</p>}
              </div>
            </li>
          ))}
        </ol>
      )}
    </article>
  );
}

export default function ReadingPage() {
  const pages = sessions.reduce((sum, s) => sum + s.to - s.from + 1, 0);
  return (
    <div>
      <InkDefs />
      <header className="site-header">
        <Wordmark />
        <div className="header-tools">
          <ThemeToggle />
        </div>
      </header>

      <main className="shell rd">
        <section className="cs-hero">
          <h1 className="cs-title">
            reading<span className="cs-title-dot">.</span>
          </h1>
          <p className="hand cs-kicker">{description}</p>
          <Shelf />
          {sessions.length > 0 && (
            <p className="label">
              {plural(books.length, "book")} · {plural(sessions.length, "session")} · {plural(pages, "page")}
            </p>
          )}
        </section>

        {shelf.length > 0 && (
          <section className="rd-books">
            {shelf.map((book, i) => (
              <BookCard key={book.title} book={book} id={`book-${i}`} />
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
