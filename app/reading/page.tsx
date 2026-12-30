import type { Metadata } from "next";
import { ThemeToggle, Wordmark } from "@/components/portfolio-shell";
import Link from "next/link";
import { books, notes, type Book } from "@/lib/reading";
import { BookEntry } from "./book-entry";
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

const lastRead = (book: Book) => book.sessions.reduce((last, s) => (s.date > last ? s.date : last), "");

const order = { reading: 0, paused: 1, finished: 2 };
const shelf = [...books].sort((a, b) => order[a.status] - order[b.status] || lastRead(b).localeCompare(lastRead(a)));
const sessions = books.flatMap((b) => b.sessions);
const minutes = sessions.reduce((sum, s) => sum + (s.minutes ?? 0), 0);

const count = (n: number, word: string) => ({ n: n.toLocaleString("en-US"), label: n === 1 ? word : `${word}s` });
const stats = [
  count(books.length, "book"),
  count(sessions.length, "session"),
  count(sessions.reduce((sum, s) => sum + s.to - s.from + 1, 0), "page"),
  ...(minutes > 0 ? [count(minutes, "minute")] : []),
];

export default function ReadingPage() {
  return (
    <div className="rd">
      <div className="rd-band">
        <header className="rd-bar">
          <Wordmark />
          <ThemeToggle />
        </header>
        <div className="rd-wrap rd-hero">
          <h1 className="rd-h1">reading</h1>
          <p className="rd-text">{description} the pages, the date and whatever stuck.</p>
          {sessions.length > 0 && (
            <dl className="rd-stats">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt>{stat.label}</dt>
                  <dd>{stat.n}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      <main className="rd-wrap">
        {shelf.map((book) => (
          <BookEntry key={book.title} book={book} />
        ))}
        <section className="rd-book">
          <h2 className="rd-h2">chapter notes</h2>
          <ul className="rd-notes">
            {notes.map((note) => (
              <li key={note.href}>
                <Link href={note.href}>
                  <strong>{note.title}</strong>
                  <span>{note.author}</span>
                  <span>chapter {note.chapters.join(", ")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
