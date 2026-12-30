import type { ReactNode } from "react";
import { HerHairBack, HerHead, HimHead, skin, type Mood } from "./faces";

/* The people and props every scene is built from. Feet stand on y = 0, a person is about 210 tall. */

type Tone = "red" | "soft" | "paper" | "tan" | "ink" | "navy";
type Point = [number, number];
type Limb = [bend: Point, end: Point];

const tone: Record<Tone, string> = {
  red: "var(--accent)",
  soft: "var(--accent-soft)",
  paper: "var(--sheet)",
  tan: "var(--cover)",
  ink: "var(--ink)",
  navy: "#34405a",
};

const hairs = {
  short: "M-22 -182Q-25 -209 0 -209Q25 -209 22 -182Q15 -196 -4 -195Q-17 -194 -22 -182Z",
  long: "M-24 -152Q-32 -210 0 -210Q32 -210 24 -152L16 -154Q22 -188 6 -197Q-15 -194 -15 -154Z",
  bun: "M-22 -182Q-25 -207 0 -207Q25 -207 22 -182Q15 -196 -4 -195Q-17 -194 -22 -182ZM-9 -205A10 10 0 1 1 9 -205Z",
  curly: "M-22 -178C-36 -184 -32 -200 -22 -200C-22 -214 -4 -218 2 -210C12 -218 26 -210 23 -200C34 -196 32 -182 22 -178C20 -190 12 -194 2 -193C-10 -194 -18 -188 -22 -178Z",
  bald: "M-22 -176Q-26 -188 -20 -192Q-17 -184 -19 -174ZM22 -176Q26 -188 20 -192Q18 -184 20 -174Z",
};

const mouths = {
  smile: "M0 -169Q6 -163 12 -169",
  grin: "M-1 -170H14Q12 -161 6 -161Q0 -162 -1 -170Z",
  sad: "M2 -165Q7 -170 12 -165",
  flat: "M2 -167H11",
  gasp: "M3 -167A3.6 4.4 0 1 0 10.2 -167A3.6 4.4 0 1 0 3 -167Z",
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
  nod = 0,
  who,
  tint = "#e2b48c",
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
  nod?: number;
  /** The two leads: him plays Joe, her plays the customer. */
  who?: "him" | "her";
  tint?: string;
  shirt?: Tone;
  legs?: Tone;
  hair?: keyof typeof hairs;
  mouth?: Mood;
  back?: Limb;
  front?: Limb;
  left?: Limb;
  right?: Limb;
  held?: ReactNode;
}) {
  const top = who === "him" ? "red" : who === "her" ? "paper" : shirt;
  const leg = who === "her" ? "ink" : legs;
  const flesh = { fill: who ? skin[who] : tint };
  const foot = ([fx, fy]: Point) => `M${fx - 8} ${fy + 7}Q${fx - 9} ${fy - 5} ${fx + 3} ${fy - 4}Q${fx + 17} ${fy - 1} ${fx + 17} ${fy + 7}Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${turn} 0 -100)`}>
      {who === "her" && (
        <g transform={`translate(1 -188) rotate(${nod * 0.4}) scale(0.35)`}>
          <HerHairBack />
        </g>
      )}
      <Tube from={[-14, -137]} limb={back} fill={top} />
      <circle className="sc" style={flesh} cx={back[1][0]} cy={back[1][1]} r={7.5} />
      <Tube from={[-8, -74]} limb={left} fill={leg} width={16} />
      <Tube from={[8, -74]} limb={right} fill={leg} width={16} />
      <path className="sc-ink" d={foot(left[1]) + foot(right[1])} />
      <path className="sc" style={flesh} d="M-7 -162V-140Q0 -134 7 -140V-162Z" />
      <path
        className="sc"
        style={{ fill: tone[who === "her" ? "navy" : top] }}
        d={who === "her" ? "M-11 -148Q0 -138 11 -148Q19 -146 18 -132L16 -106L28 -48Q0 -42 -28 -48L-16 -106L-18 -132Q-19 -146 -11 -148Z" : "M-12 -148Q0 -143 12 -148Q22 -146 21 -132L18 -68H-18L-21 -132Q-22 -146 -12 -148Z"}
      />
      {who === "him" && (
        <>
          <path className="sc" d="M-9 -147L1 -112L11 -147Q0 -143 -9 -147Z" />
          <path className="sc-ink" d="M-2 -143H5L4 -138L7 -121L2 -114L-3 -121L-1 -138Z" />
        </>
      )}
      {who ? (
        <g transform={`translate(1 ${who === "him" ? -194 : -188}) rotate(${nod}) scale(0.35)`}>
          {who === "him" ? <HimHead mood={mouth} edge={7} /> : <HerHead mood={mouth} edge={7} />}
        </g>
      ) : (
        <g transform={`translate(0 -158) rotate(${nod}) scale(1.24) translate(0 158)`}>
        <path className="sc" style={flesh} d="M-21 -184C-21 -199 -12 -205 1 -205C15 -205 22 -197 22 -183C22 -167 14 -157 2 -157C-12 -157 -21 -168 -21 -184Z" />
        <circle className="sc-cheek" cx={-5} cy={-173} r={4} />
        <circle className="sc-cheek" cx={16.5} cy={-173} r={3.4} />
        <path className="sc-ink" d={hairs[hair]} />
        <ellipse className="sc-dot" cx={0} cy={-181} rx={2} ry={2.8} />
        <ellipse className="sc-dot" cx={12} cy={-181} rx={2} ry={2.8} />
        <path className="sc-thin" d={mouth === "sad" ? "M-5 -188L2 -191M16 -188L11 -191" : mouth === "gasp" ? "M-4 -192Q0 -195 3 -192M10 -192Q14 -195 17 -192" : "M-4 -189Q0 -191 3 -189M10 -189Q13 -191 16 -189"} />
        <path className="sc-thin" d="M7 -180Q11 -175 6 -174" />
        <path className={mouth === "grin" || mouth === "gasp" ? "sc-mouth" : "sc-thin"} d={mouths[mouth]} />
      </g>
      )}
      {held}
      <Tube from={[14, -137]} limb={front} fill={top} />
      <circle className="sc" style={flesh} cx={front[1][0]} cy={front[1][1]} r={7.5} />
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

/** A tinted room or sky, with solid ground from `ground` down. */
export function Scene({ label, ground = 292, top = 0, tint, children }: { label: string; ground?: number; top?: number; tint?: boolean; children: ReactNode }) {
  return (
    <svg className={tint ? "ch-scene ch-tint" : "ch-scene"} viewBox={`0 ${top} 600 ${340 - top}`} role="img" aria-label={label}>
      <path className="sc" style={{ fill: "var(--cover)" }} d={`M-10 ${ground}H610V350H-10Z`} />
      {children}
    </svg>
  );
}
