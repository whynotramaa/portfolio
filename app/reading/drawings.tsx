const f = (n: number) => Number(n.toFixed(1));

/** How far a page rises above the gutter, u from 0 at the gutter to 1 at the outer edge. */
const rise = (u: number) => -110 * Math.sqrt(u) * Math.exp(-1.25 * u);

/** A line that follows the curve of an open page. side is -1 for left, 1 for right. */
const along = (side: number, y: number, from: number, to: number, width = 290) =>
  Array.from({ length: 25 }, (_, i) => {
    const u = from + ((to - from) * i) / 24;
    return `${f(600 + side * u * width)} ${f(y + rise(u))}`;
  });

const sheet = (side: number, dx: number, dy: number) =>
  `M${along(side, 160 + dy, 0, 1, 290 + dx).join("L")}L${along(side, 470 + dy, 1, 0, 290 + dx).join("L")}Z`;

export function OpenBook() {
  const rows = Array.from({ length: 9 }, (_, i) => 214 + i * 25);
  return (
    <svg className="rd-open" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="an open book with a ribbon bookmark and one passage marked">
      <path className="rd-cover" d="M274 158Q274 148 284 148H916Q926 148 926 158V482Q926 492 916 492H616Q600 492 600 500Q600 492 584 492H284Q274 492 274 482Z" />
      {[-1, 1].map((side) => (
        <g key={side}>
          <path className="rd-sheet" d={sheet(side, 16, 12)} />
          <path className="rd-sheet" d={sheet(side, 8, 6)} />
          <path className="rd-sheet" d={sheet(side, 0, 0)} />
        </g>
      ))}
      <path className="rd-soft" d={`M${along(1, 298, 0.2, 0.88).join("L")}L${along(1, 356, 0.88, 0.2).join("L")}Z`} />
      <path
        className="rd-thin"
        d={[-1, 1].map((side) => rows.map((y, i) => `M${along(side, y, 0.2, side === 1 ? (i === 5 ? 0.62 : 0.88) : i === 8 ? 0.5 : 0.88).join("L")}`).join("")).join("")}
      />
      <path className="rd-ribbon" d="M604 146C634 210 610 320 622 420C626 462 640 500 634 548L645 536L658 546C662 500 646 462 641 418C630 320 654 210 618 134Z" />
      <path className="rd-mark" d="M646 268V250H664M868 246H886V264M886 312V330H868M664 334H646V316" />
    </svg>
  );
}

export function BookSection() {
  const page = (y: number) => `M92 ${y}H424`;
  return (
    <svg className="rd-section" viewBox="0 0 560 330" role="img" aria-label="a book measured from the side: the pages read sit above the bookmark, the pages to go sit below it">
      <path className="rd-axis" d="M30 180H470M258 66V294" />
      <path className="rd-soft" d="M78 104H424V152H70Q72 126 78 104Z" />
      <path className="rd-faint" d={Array.from({ length: 21 }, (_, i) => page(110 + i * 7)).join("")} />
      <path className="rd-fine" d="M424 104V256M78 104Q58 180 78 256" />
      <path className="rd-fine" d="M436 92H82Q44 180 82 268H436V256H78Q58 180 78 104H436Z" />
      <path className="rd-faint" d={Array.from({ length: 36 }, (_, i) => `M${90 + i * 9.6} 104l8-12M${90 + i * 9.6} 268l8-12`).join("")} />
      <path className="rd-ribbon-line" d="M250 152H424C452 152 446 176 458 196" />
      <path className="rd-faint" d="M62 84V36M436 84V36M430 104H494M464 152H494M430 256H494" />
      <path className="rd-faint" d="M62 44H214M286 44H436M486 104V152V256" />
      <path className="rd-fine" d="M57 49l10-10M431 49l10-10M481 109l10-10M481 157l10-10M481 261l10-10" />
      <g className="rd-labels">
        <text x={250} y={50} textAnchor="middle">
          one book
        </text>
        <text x={500} y={133}>
          read
        </text>
        <text x={500} y={209}>
          to go
        </text>
        <text x={258} y={318} textAnchor="middle">
          the ribbon marks where I stopped
        </text>
      </g>
    </svg>
  );
}

const steps = [
  {
    title: "open",
    text: "start where the ribbon is.",
    art: (
      <>
        <path className="rd-fine" d="M62 14H132Q138 14 138 20V106Q138 112 132 112H62ZM72 14V112" />
        <path className="rd-faint" d="M88 36H122M88 46H112" />
        <path className="rd-ribbon" d="M112 112V130L117 125L122 130V112Z" />
      </>
    ),
  },
  {
    title: "read",
    text: "some pages, not a target.",
    art: (
      <>
        <path className="rd-fine" d="M100 40C84 28 56 28 38 34V104C56 98 84 98 100 110C116 98 144 98 162 104V34C144 28 116 28 100 40V110" />
        <path className="rd-faint" d="M50 50Q70 45 88 52M50 62Q70 57 88 64M50 74Q70 69 88 76M112 52Q130 45 150 50M112 64Q130 57 150 62" />
        <path className="rd-mark" d="M140 18C122 4 84 4 66 16M66 16l3-9M66 16l9 1" />
      </>
    ),
  },
  {
    title: "mark",
    text: "keep the line that stuck.",
    art: (
      <>
        <path className="rd-soft" d="M52 56H148V74H52Z" />
        <path className="rd-faint" d="M52 28H148M52 46H136M52 84H148M52 102H112" />
        <path className="rd-fine" d="M58 65H142" />
        <path className="rd-mark" d="M42 60V50H52M148 50H158V60M158 70V80H148M52 80H42V70" />
      </>
    ),
  },
  {
    title: "log",
    text: "the pages fill in on this page.",
    art: (
      <>
        {Array.from({ length: 18 }, (_, i) => (
          <rect key={i} className={i < 8 ? "rd-leaf rd-leaf-read" : "rd-leaf"} x={42 + (i % 6) * 20} y={20 + Math.floor(i / 6) * 32} width={14} height={24} rx={2} />
        ))}
      </>
    ),
  },
];

export function Steps() {
  return (
    <ol className="rd-steps">
      {steps.map((step) => (
        <li key={step.title}>
          <svg viewBox="0 0 200 134" aria-hidden="true">
            {step.art}
          </svg>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
