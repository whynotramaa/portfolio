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
  /** colour of its page strip, as a hue from 0 to 360 */
  h: number;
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
    h: 25,
    status: "reading",
    sessions: [{ date: "2027-01-02", from: 1, to: 24, minutes: 40, note: "what stuck" }],
  },
*/
export const books: Book[] = [];
