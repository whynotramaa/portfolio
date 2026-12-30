export type Session = {
  /** yyyy-mm-dd */
  date: string;
  /** first and last page read */
  from: number;
  to: number;
  minutes?: number;
  note?: string;
};

export type Book = {
  title: string;
  author: string;
  /** total pages */
  pages: number;
  status: "reading" | "finished" | "paused";
  /** one line verdict, once there is one */
  verdict?: string;
  sessions: Session[];
};

/*
  Everything on /reading comes from this list. Session order doesn't matter.

  {
    title: "book name",
    author: "who wrote it",
    pages: 320,
    status: "reading",
    sessions: [{ date: "2027-01-02", from: 1, to: 24, minutes: 40, note: "what stuck" }],
  },
*/
export const books: Book[] = [];

/** Written-up chapters, each book on its own page. */
export const notes = [
  {
    title: "How to Sell Anything to Anybody",
    author: "Joe Girard",
    href: "/reading/how-to-sell-anything-to-anybody",
    chapters: ["01, the introduction"],
  },
];
