import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ThemeToggle, Wordmark } from "@/components/portfolio-shell";
import { books, type Book } from "@/lib/reading";
import "./reading.css";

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

const sessions = books.flatMap((b) => b.sessions);
const groups = (
  [
    ["reading", "now"],
    ["paused", "paused"],
    ["finished", "finished"],
  ] as const
)
  .map(([status, label]) => ({
    label,
    books: books.filter((b) => b.status === status).sort((a, b) => lastRead(b).localeCompare(lastRead(a))),
  }))
  .filter((group) => group.books.length > 0);

/** The whole book as one strip, with every session drawn at the pages it covered. */
function PageStrip({ book }: { book: Book }) {
  const at = book.status === "finished" ? book.pages : furthest(book);
  const pct = (n: number) => `${(n / book.pages) * 100}%`;
  return (
    <div className="rd-strip" role="img" aria-label={`${at} of ${book.pages} pages read, over ${plural(book.sessions.length, "session")}`}>
      <span className="rd-strip-read" style={{ width: pct(at) }} />
      {book.sessions.map((s) => (
        <span key={`${s.date}-${s.from}`} className="rd-strip-session" style={{ left: pct(s.from - 1), width: pct(s.to - s.from + 1) }} />
      ))}
    </div>
  );
}

function BookEntry({ book }: { book: Book }) {
  const at = furthest(book);
  const log = [...book.sessions].sort((a, b) => b.date.localeCompare(a.date) || b.from - a.from);
  return (
    <article className="rd-book" style={v({ "--h": book.h })}>
      <header>
        <h3 className="rd-title">{book.title}</h3>
        <p className="rd-meta">{book.author}</p>
      </header>
      {book.verdict && <p className="rd-body">{book.verdict}</p>}
      <div>
        <PageStrip book={book} />
        <p className="rd-meta rd-count">{book.status === "finished" ? `${book.pages} pages` : `page ${at} of ${book.pages}`}</p>
      </div>
      {log.length > 0 && (
        <ol className="rd-log">
          {log.map((s) => (
            <li key={`${s.date}-${s.from}`}>
              <time className="rd-meta" dateTime={s.date}>
                {formatDate(s.date)}
              </time>
              <div>
                <p>
                  pages {s.from} to {s.to}
                </p>
                {s.note && <p className="rd-note">{s.note}</p>}
              </div>
              {s.minutes && <span className="rd-meta">{s.minutes} min</span>}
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
    <div className="rd">
      <header className="site-header">
        <Wordmark />
        <div className="header-tools">
          <ThemeToggle />
        </div>
      </header>

      <main className="shell rd-main">
        <header>
          <h1 className="rd-display">reading</h1>
          <p className="rd-lede">{description}</p>
          {sessions.length > 0 && (
            <p className="rd-meta rd-totals">
              {plural(books.length, "book")}, {plural(sessions.length, "session")}, {plural(pages, "page")}
            </p>
          )}
        </header>

        {groups.map((group) => (
          <section key={group.label} className="rd-group">
            <h2 className="rd-heading">{group.label}</h2>
            {group.books.map((book) => (
              <BookEntry key={book.title} book={book} />
            ))}
          </section>
        ))}
        {!groups.length && <p className="rd-group rd-empty">no books yet. the first one shows up here once I log a session.</p>}
      </main>
    </div>
  );
}
