import type { Metadata } from "next";
import { ThemeToggle, Wordmark } from "@/components/portfolio-shell";
import { books, type Book } from "@/lib/reading";
import { BookEntry, Leaves } from "./book-entry";
import { BookSection, OpenBook, Steps } from "./drawings";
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
          <p className="rd-text">{description}</p>
        </div>
      </div>

      <main className="rd-wrap">
        <div className="rd-panel rd-panel-hero">
          <OpenBook />
        </div>

        <section className="rd-intro">
          <p className="rd-statement">this is where I keep the books I read. every session gets logged with its pages, and with whatever stuck.</p>
          <BookSection />
        </section>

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

        {shelf.map((book) => (
          <BookEntry key={book.title} book={book} />
        ))}
        {!shelf.length && (
          <section className="rd-book">
            <h2 className="rd-h2">the first book</h2>
            <p className="rd-text">nothing logged yet. these sheets fill in as I read.</p>
            <div className="rd-panel">
              <Leaves pages={400} />
            </div>
          </section>
        )}

        <section className="rd-book">
          <h2 className="rd-h2">how does a session work?</h2>
          <p className="rd-text">four small steps, then the book goes back on the table.</p>
          <Steps />
        </section>
      </main>
    </div>
  );
}
