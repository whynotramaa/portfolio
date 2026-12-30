import type { Metadata } from "next";
import { ThemeToggle, Wordmark } from "@/components/portfolio-shell";
import { books, type Book } from "@/lib/reading";
import { Anatomy, BookEntry } from "./iso-book";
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

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
const lastRead = (book: Book) => book.sessions.reduce((last, s) => (s.date > last ? s.date : last), "");

const sessions = books.flatMap((b) => b.sessions);
const groups = (
  [
    ["reading", "reading now"],
    ["paused", "on pause"],
    ["finished", "finished"],
  ] as const
)
  .map(([status, label]) => ({
    label,
    books: books.filter((b) => b.status === status).sort((a, b) => lastRead(b).localeCompare(lastRead(a))),
  }))
  .filter((group) => group.books.length > 0);

export default function ReadingPage() {
  const pages = sessions.reduce((sum, s) => sum + s.to - s.from + 1, 0);
  return (
    <div className="rd">
      <header className="rd-bar">
        <Wordmark />
        <ThemeToggle />
      </header>

      <main className="rd-main">
        <section className="rd-hero">
          <div>
            <h1 className="rd-display">reading</h1>
            <p className="rd-lede">
              {description}{" "}
              {sessions.length > 0
                ? `${plural(books.length, "book")}, ${plural(sessions.length, "session")} and ${plural(pages, "page")} so far.`
                : "no books yet, the first one lands here soon."}
            </p>
          </div>
          <Anatomy />
        </section>

        {groups.map((group) => (
          <section key={group.label} className="rd-group">
            <h2 className="rd-heading">{group.label}</h2>
            {group.books.map((book) => (
              <BookEntry key={book.title} book={book} />
            ))}
          </section>
        ))}
      </main>
    </div>
  );
}
