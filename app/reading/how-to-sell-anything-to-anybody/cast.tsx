import type { ReactNode } from "react";

/* The people and props every scene is built from. Feet stand on y = 0, a person is about 210 tall. */

type Tone = "red" | "soft" | "paper" | "tan" | "ink";
type Point = [number, number];
type Limb = [bend: Point, end: Point];

const tone: Record<Tone, string> = {
  red: "var(--accent)",
  soft: "var(--accent-soft)",
  paper: "var(--sheet)",
  tan: "var(--cover)",
  ink: "var(--ink)",
};

const hairs = {
  short: "M-22 -182Q-25 -209 0 -209Q25 -209 22 -182Q15 -196 -4 -195Q-17 -194 -22 -182Z",
  slick: "M-22 -180Q-27 -206 -6 -210Q26 -214 23 -184Q20 -196 6 -198Q-10 -196 -16 -190Q-18 -184 -22 -180Z",
  long: "M-24 -152Q-32 -210 0 -210Q32 -210 24 -152L16 -154Q22 -188 6 -197Q-15 -194 -15 -154Z",
  bun: "M-22 -182Q-25 -207 0 -207Q25 -207 22 -182Q15 -196 -4 -195Q-17 -194 -22 -182ZM-9 -205A10 10 0 1 1 9 -205Z",
  curly: "M-22 -178C-36 -184 -32 -200 -22 -200C-22 -214 -4 -218 2 -210C12 -218 26 -210 23 -200C34 -196 32 -182 22 -178C20 -190 12 -194 2 -193C-10 -194 -18 -188 -22 -178Z",
  bald: "M-22 -176Q-26 -188 -20 -192Q-17 -184 -19 -174ZM22 -176Q26 -188 20 -192Q18 -184 20 -174Z",
};

const mouths = {
  smile: "M-3 -169Q4 -161 12 -169",
  grin: "M-4 -170H13Q11 -159 4 -159Q-3 -160 -4 -170Z",
  sad: "M-2 -164Q4 -171 11 -164",
  flat: "M-2 -167H10",
  gasp: "M0 -167A4 5 0 1 0 8 -167A4 5 0 1 0 0 -167Z",
};

function Tube({ from, limb, fill, width = 15 }: { from: Point; limb: Limb; fill: Tone; width?: number }) {
  const d = `M${from}Q${limb[0]} ${limb[1]}`;
  return (
    <>
      <path d={d} fill="none" stroke="var(--ink)" strokeWidth={width + 5} strokeLinecap="round" />
      <path d={d} fill="none" stroke={tone[fill]} strokeWidth={width} strokeLinecap="round" />
    </>
  );
}

export function Person({
  x,
  y,
  s = 1,
  flip,
  turn = 0,
  joe,
  shirt = "paper",
  legs = "tan",
  hair = "short",
  mouth = "smile",
  back = [[-34, -112], [-25, -82]],
  front = [[34, -112], [25, -82]],
  left = [[-11, -38], [-12, -6]],
  right = [[11, -38], [12, -6]],
  held,
}: {
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  turn?: number;
  joe?: boolean;
  shirt?: Tone;
  legs?: Tone;
  hair?: keyof typeof hairs;
  mouth?: keyof typeof mouths;
  back?: Limb;
  front?: Limb;
  left?: Limb;
  right?: Limb;
  held?: ReactNode;
}) {
  const top = joe ? "red" : shirt;
  const foot = ([fx, fy]: Point) => `M${fx - 8} ${fy + 7}Q${fx - 9} ${fy - 5} ${fx + 3} ${fy - 4}Q${fx + 17} ${fy - 1} ${fx + 17} ${fy + 7}Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${turn} 0 -100)`}>
      <Tube from={[-14, -137]} limb={back} fill={top} />
      <circle className="sc" cx={back[1][0]} cy={back[1][1]} r={7.5} />
      <Tube from={[-8, -74]} limb={left} fill={legs} width={16} />
      <Tube from={[8, -74]} limb={right} fill={legs} width={16} />
      <path className="sc-ink" d={foot(left[1]) + foot(right[1])} />
      <path className="sc" d="M-7 -162V-140H7V-162Z" />
      <path className="sc" style={{ fill: tone[top] }} d="M-12 -148Q0 -143 12 -148Q22 -146 21 -132L18 -68H-18L-21 -132Q-22 -146 -12 -148Z" />
      {joe && (
        <>
          <path className="sc" d="M-9 -147L1 -112L11 -147Q0 -143 -9 -147Z" />
          <path className="sc-ink" d="M-2 -143H5L4 -138L7 -121L2 -114L-3 -121L-1 -138Z" />
        </>
      )}
      <ellipse className="sc" cx={0} cy={-181} rx={21} ry={23} />
      <path className="sc-ink" d={hairs[joe ? "slick" : hair]} />
      <circle className="sc-ink" cx={-1} cy={-182} r={2.4} />
      <circle className="sc-ink" cx={11} cy={-182} r={2.4} />
      <path className="sc-thin" d="M6 -180L9 -174L5 -173" />
      <path className="sc-thin" d={mouths[mouth]} />
      {held}
      <Tube from={[14, -137]} limb={front} fill={top} />
      <circle className="sc" cx={front[1][0]} cy={front[1][1]} r={7.5} />
    </g>
  );
}

/** A car 216 long, front to the right, wheels on y = 5. */
export function Car({ x, y, s = 1, flip, fill = "red", children }: { x: number; y: number; s?: number; flip?: boolean; fill?: Tone; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path
        className="sc"
        style={{ fill: tone[fill] }}
        d="M0 -22Q0 -48 24 -50L44 -52L68 -84Q72 -90 80 -90H138Q146 -90 151 -84L174 -52Q214 -48 216 -30V-20Q216 -14 208 -14H8Q0 -14 0 -22Z"
      />
      <path className="sc" d="M60 -53L80 -79H104V-53ZM114 -53V-79H137L157 -53Z" />
      {children}
      <path className="sc-thin" d="M109 -53V-18M120 -42H132" />
      <path className="sc" d="M206 -40H214V-30H204Z" />
      <path className="sc-ink" d="M1 -40H10V-29H1Z" />
      {[46, 170].map((cx) => (
        <g key={cx}>
          <circle className="sc-ink" cx={cx} cy={-14} r={20} />
          <circle className="sc" cx={cx} cy={-14} r={8} />
        </g>
      ))}
    </g>
  );
}

export function Bubble({ x, y, w, tail, children }: { x: number; y: number; w: number; tail: number; children: string }) {
  return (
    <g>
      <path
        className="sc"
        d={`M${x + 12} ${y}H${x + w - 12}Q${x + w} ${y} ${x + w} ${y + 12}V${y + 28}Q${x + w} ${y + 40} ${x + w - 12} ${y + 40}H${tail + 14}L${tail} ${y + 55}L${tail + 1} ${y + 40}H${x + 12}Q${x} ${y + 40} ${x} ${y + 28}V${y + 12}Q${x} ${y} ${x + 12} ${y}Z`}
      />
      <text x={x + w / 2} y={y + 27} textAnchor="middle">
        {children}
      </text>
    </g>
  );
}

export function Scene({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="ch-scene" viewBox="0 0 600 340" role="img" aria-label={label}>
      {children}
    </svg>
  );
}
