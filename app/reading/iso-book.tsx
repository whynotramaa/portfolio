"use client";

import { useId, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { Book } from "@/lib/reading";

const C = Math.cos(Math.PI / 6);
const S = 0.5;
const W = 230;
const D = 165;

const v = (vars: Record<string, string | number>) => vars as CSSProperties;
const f = (n: number) => Number(n.toFixed(2));

/** Corner of the book footprint on screen, z pages down. */
const at = (x: number, y: number, z = 0) => `${f(C * (x - y + D))} ${f(S * (x + y) + z)}`;
const topPlane = (z: number) => `matrix(${f(C)} ${S} ${f(-C)} ${S} ${f(C * D)} ${z})`;
const leftPlane = (z: number) => `matrix(${f(C)} ${S} 0 1 0 ${f(S * D + z)})`;
const rightPlane = (z: number) => `matrix(${f(C)} ${-S} 0 1 ${f(C * W)} ${f(S * (W + D) + z)})`;

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const LEVELS = [16, 12, 9, 6, 3];
const CELL = 2.6;

function Dither({ id }: { id: string }) {
  return (
    <defs>
      {LEVELS.map((level, i) => (
        <pattern key={level} id={`${id}-${i}`} width={CELL * 4} height={CELL * 4} patternUnits="userSpaceOnUse">
          <path
            className="rd-tone"
            d={BAYER.map((n, k) => (n < level ? `M${f((k % 4) * CELL)} ${f(Math.floor(k / 4) * CELL)}h${CELL}v${CELL}h${-CELL}z` : "")).join("")}
          />
        </pattern>
      ))}
    </defs>
  );
}

/** A w by h rectangle that fades from solid to sparse. */
function Fade({ id, w, h }: { id: string; w: number; h: number }) {
  const step = w / LEVELS.length;
  return LEVELS.map((level, i) => <rect key={level} x={f(i * step)} width={f(step)} height={f(h)} fill={`url(#${id}-${i})`} />);
}

function Slab({ z, h, tone, lines, children }: { z: number; h: number; tone?: string; lines?: boolean; children?: ReactNode }) {
  const edges: string[] = [];
  if (lines) for (let y = 5; y < h - 2; y += 5) edges.push(`M${at(0, D, z + y)}L${at(W, D, z + y)}L${at(W, 0, z + y)}`);
  return (
    <>
      <path className="rd-paper" d={`M${at(0, 0, z)}L${at(W, 0, z)}L${at(W, 0, z + h)}L${at(W, D, z + h)}L${at(0, D, z + h)}L${at(0, D, z)}Z`} />
      {tone && (
        <>
          <g transform={leftPlane(z)}>
            <Fade id={tone} w={W} h={h} />
          </g>
          <g transform={rightPlane(z)}>
            <Fade id={tone} w={D} h={h} />
          </g>
        </>
      )}
      {lines && <path className="rd-hair" d={edges.join("")} />}
      {children}
      <path
        className="rd-line"
        d={`M${at(0, 0, z)}L${at(W, 0, z)}L${at(W, D, z)}L${at(0, D, z)}ZM${at(0, D, z)}L${at(0, D, z + h)}L${at(W, D, z + h)}L${at(W, 0, z + h)}L${at(W, 0, z)}M${at(W, D, z)}L${at(W, D, z + h)}`}
      />
    </>
  );
}

/** Four small compositions. The title decides which one a book gets. */
function CoverArt({ seed, tone, z }: { seed: number; tone: string; z: number }) {
  const m = 22;
  const w = W - m * 2;
  const h = D - m * 2;
  const motifs = [
    <>
      <circle cx={w - 34} cy={h / 2} r={34} fill={`url(#${tone}-1)`} />
      <path className="rd-line" d={Array.from({ length: 6 }, (_, i) => `M${f(i * 23.6)} ${h / 2}a34 34 0 1 0 68 0a34 34 0 1 0 -68 0`).join("")} />
    </>,
    <>
      <path d={`M0 ${h}V${h - 60}A60 60 0 0 1 60 ${h}Z`} fill={`url(#${tone}-0)`} />
      <path className="rd-line" d={[30, 60, 90, 120].map((r) => `M0 ${h - r}A${r} ${r} 0 0 1 ${r} ${h}`).join("")} />
      <path className="rd-line" d={`M0 0H${w}V${h}H0Z`} />
    </>,
    <>
      <rect x={w / 2} width={w / 2} height={h} fill={`url(#${tone}-2)`} />
      <path className="rd-line" d={`M0 0H${w}V${h}H0ZM${w / 2} 0V${h}M0 ${h / 2}H${w / 2}`} />
      <path className="rd-hair" d={Array.from({ length: 9 }, (_, i) => `M0 ${f(h - 60 * (1 - i / 9) ** 1.6)}H${w / 2}`).join("")} />
    </>,
    <>
      <path d={`M${w / 3} ${h / 2}a31 31 0 0 1 62 0Z`} fill={`url(#${tone}-0)`} />
      <path
        className="rd-line"
        d={[0, 1, 2].map((i) => `M${f((i * w) / 3)} ${h / 2}a31 31 0 0 1 62 0ZM${f((i * w) / 3)} ${h / 2}a31 31 0 0 0 62 0`).join("")}
      />
    </>,
  ];
  return (
    <g transform={topPlane(z)}>
      <g transform={`translate(${m} ${m})`}>{motifs[seed % motifs.length]}</g>
    </g>
  );
}

const seedOf = (title: string) => [...title].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);

/** An exploded book that doubles as the key for every drawing below it. */
export function Anatomy() {
  const tone = useId();
  const right = f(C * (W + D));
  const parts = [
    { label: "the book", y: S * W - 37, x: right },
    { label: "what stuck", y: S * W + 74, x: right },
    { label: "one session", y: S * W + 201, x: right + 38 },
    { label: "pages to go", y: S * W + 262, x: right },
  ];
  return (
    <svg className="rd-anatomy" viewBox="-4 -44 590 552" role="img" aria-label="an exploded drawing of a book: the cover, a note of what stuck, one session as a coloured slab of pages, and the pages to go">
      <Dither id={tone} />
      <g className="rd-part" style={v({ "--dy": "-14px" })}>
        <Slab z={300} h={6} />
      </g>
      <Slab z={222} h={64} lines />
      <g className="rd-part" style={v({ "--dx": "-38px", "--dy": "-22px" })}>
        <g transform={`translate(38 22)`}>
          <Slab z={166} h={30} tone={tone} />
        </g>
      </g>
      <g className="rd-part" style={v({ "--dy": "18px" })}>
        <Slab z={132} h={34} lines />
      </g>
      <g className="rd-part" style={v({ "--dy": "76px" })}>
        <Slab z={74} h={0}>
          <g transform={topPlane(74)}>
            <rect x={24} y={62} width={118} height={13} fill={`url(#${tone}-3)`} />
            <path className="rd-hair" d="M24 36H190M24 55H176M24 74H142M24 93H198M24 112H120" />
          </g>
        </Slab>
      </g>
      <g className="rd-part" style={v({ "--dy": "184px" })}>
        <Slab z={-40} h={6}>
          <CoverArt seed={0} tone={tone} z={-40} />
        </Slab>
      </g>
      <g className="rd-callouts">
        {parts.map((p) => (
          <g key={p.label}>
            <path className="rd-line" d={`M${p.x + 6} ${p.y}H424`} />
            <circle className="rd-dot" cx={p.x + 6} cy={p.y} r={2.6} />
            <text x={434} y={p.y + 6}>
              {p.label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

type Piece = { from: number; to: number; session?: number };

/** Cuts the page block into sessions and the pages between them, front to back. */
function cut(book: Book) {
  const pieces: Piece[] = [];
  let page = 0;
  book.sessions
    .map((s, session) => ({ from: s.from - 1, to: Math.min(s.to, book.pages), session }))
    .sort((a, b) => a.from - b.from)
    .forEach((s) => {
      const from = Math.max(page, s.from);
      if (s.to <= from) return;
      if (from > page) pieces.push({ from: page, to: from });
      pieces.push({ ...s, from });
      page = s.to;
    });
  if (page < book.pages) pieces.push({ from: page, to: book.pages });
  return pieces;
}

const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const formatDate = (date: string) => day.format(new Date(date)).toLowerCase();

export function BookEntry({ book }: { book: Book }) {
  const tone = useId();
  const [active, setActive] = useState<number | null>(null);
  const thick = Math.max(52, Math.min(170, book.pages * 0.24));
  const y = (page: number) => 6 + (page / book.pages) * thick;
  const read = Math.min(book.pages, Math.max(0, ...book.sessions.map((s) => s.to)));
  const log = book.sessions.map((s, i) => ({ ...s, i })).sort((a, b) => b.date.localeCompare(a.date) || b.from - a.from);

  return (
    <article className="rd-book" style={v({ "--h": book.h })}>
      <svg className="rd-block" viewBox={`-4 -4 ${f(C * (W + D)) + 34} ${f(S * (W + D) + thick) + 30}`} role="img" aria-label={`${book.title} drawn as a block of ${book.pages} pages with ${book.sessions.length} sessions marked`}>
        <Dither id={tone} />
        <Slab z={6 + thick} h={6} />
        {cut(book)
          .reverse()
          .map((p) => (
            <g
              key={p.from}
              className="rd-piece"
              data-out={p.session !== undefined && p.session === active ? "" : undefined}
            >
              <Slab z={y(p.from)} h={y(p.to) - y(p.from)} tone={p.session === undefined ? undefined : tone} lines={p.session === undefined} />
            </g>
          ))}
        <Slab z={0} h={6}>
          <CoverArt seed={seedOf(book.title)} tone={tone} z={0} />
        </Slab>
      </svg>

      <div className="rd-info">
        <h3 className="rd-title">{book.title}</h3>
        <p className="rd-by">
          {book.author}, {book.status === "finished" ? `${book.pages} pages` : `page ${read} of ${book.pages}`}
        </p>
        {book.verdict && <p className="rd-verdict">{book.verdict}</p>}
        {log.length > 0 && (
          <ol className="rd-log">
            {log.map((s) => (
              <li key={s.i} data-on={s.i === active ? "" : undefined} onPointerEnter={() => setActive(s.i)} onPointerLeave={() => setActive(null)}>
                <span>
                  pages {s.from} to {s.to}
                </span>
                <span className="rd-when">
                  <time dateTime={s.date}>{formatDate(s.date)}</time>
                  {s.minutes ? `, ${s.minutes} min` : ""}
                </span>
                {s.note && <p>{s.note}</p>}
              </li>
            ))}
          </ol>
        )}
      </div>
    </article>
  );
}
