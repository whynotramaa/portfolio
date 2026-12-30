/* The two leads. Heads are centred on 0,0 and about 160 wide, so one drawing works for a portrait and for a small scene. */

export type Mood = "smile" | "grin" | "sad" | "flat" | "gasp";

const INK = "var(--ink)";
const SHINE = "#574a40";
const PAPER = "#fffcf5";
const line = { fill: "none", stroke: INK, strokeLinecap: "round", strokeLinejoin: "round" } as const;
export const skin = { him: "#c68a60", her: "#d9a077" };

function Eyes({ x, y, mood, lash }: { x: number; y: number; mood: Mood; lash?: boolean }) {
  return [-1, 1].map((d) => (
    <g key={d} transform={`translate(${x * d} ${y}) scale(${d} 1)`}>
      {mood === "grin" ? (
        <path {...line} strokeWidth={6} d="M-14 4Q0 -13 14 4" />
      ) : (
        <>
          <ellipse cx={-1} cy={1} rx={mood === "gasp" ? 8 : 7.5} ry={mood === "gasp" ? 11 : 9} fill={INK} />
          <circle cx={d > 0 ? 2 : -4} cy={-2} r={2.6} fill={PAPER} />
          <path {...line} strokeWidth={4.5} d={mood === "sad" ? "M-14 -8Q0 -11 15 -1" : "M-14 -2Q0 -15 15 -3"} />
        </>
      )}
      {lash && <path {...line} strokeWidth={4} d="M14 -3L21 -8M12 -7L17 -13" />}
    </g>
  ));
}

function Mouth({ y, w, mood, lips }: { y: number; w: number; mood: Mood; lips: string }) {
  if (mood === "grin")
    return (
      <g transform={`translate(0 ${y})`}>
        <path d={`M${-w} -4Q0 3 ${w} -4Q${w * 0.8} 23 0 23Q${-w * 0.8} 23 ${-w} -4Z`} fill="#6d2a22" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M${-w * 0.86} -1Q0 5 ${w * 0.86} -1L${w * 0.72} 7Q0 12 ${-w * 0.72} 7Z`} fill={PAPER} />
      </g>
    );
  if (mood === "gasp") return <ellipse cx={0} cy={y + 6} rx={10} ry={13} fill="#6d2a22" stroke={INK} strokeWidth={4} />;
  const curve = mood === "sad" ? 10 : mood === "flat" ? 1 : -11;
  return (
    <g transform={`translate(0 ${y})`}>
      {mood !== "flat" && <path d={`M${-w * 0.72} ${curve < -5 ? 5 : 1}Q0 1 ${w * 0.72} ${curve < -5 ? 5 : 1}Q${w * 0.35} 17 0 17Q${-w * 0.35} 17 ${-w * 0.72} ${curve < -5 ? 5 : 1}Z`} fill={lips} />}
      <path {...line} strokeWidth={4.5} d={mood === "flat" ? `M${-w * 0.7} 5Q0 2 ${w * 0.7} 4` : `M${-w} ${curve > 5 ? 9 : 0}Q0 ${-curve * 1.4} ${w} ${curve > 5 ? 9 : -2}`} />
    </g>
  );
}

const brow = (mood: Mood, x: number, y: number) =>
  [-1, 1].map((d) => (
    <path
      key={d}
      transform={`translate(${x * d} ${y - (mood === "gasp" ? 9 : 0)}) scale(${d} 1) rotate(${mood === "sad" ? 16 : 0})`}
      d="M-19 4C-12 -6 6 -9 22 1C8 -2 -6 1 -17 9Q-21 8 -19 4Z"
      fill={INK}
      stroke={INK}
      strokeWidth={3}
      strokeLinejoin="round"
    />
  ));

export function HimHead({ mood = "smile", edge = 5 }: { mood?: Mood; edge?: number }) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g fill={skin.him} stroke={INK} strokeWidth={edge}>
        <path d="M-72 -8C-96 -18 -98 32 -70 32ZM72 -8C96 -18 98 32 70 32Z" />
        <path d="M-74 -40C-78 10 -72 60 -46 92Q-24 114 0 114Q24 114 46 92C72 60 78 10 74 -40C70 -100 -70 -100 -74 -40Z" />
      </g>
      <path d="M-84 4Q-80 10 -82 20M84 4Q80 10 82 20" fill="none" stroke="#9d6641" strokeWidth={3.5} />
      <path d="M-71 -14C-68 -36 -54 -42 -38 -40C-24 -46 -16 -58 -10 -64C8 -54 34 -54 52 -64C64 -56 70 -36 71 -14L72 -70H-72Z" fill="#ad7450" />
      <path
        d="M-76 -22C-80 30 -75 68 -51 99Q-26 125 0 125Q26 125 51 99C75 68 80 30 76 -22L68 6C67 28 62 44 52 50C46 39 30 33 14 35Q6 36 0 41Q-6 36 -14 35C-30 33 -46 39 -52 50C-62 44 -67 28 -68 6Z"
        fill={INK}
      />
      <path d="M-33 56C-20 49 20 49 33 56C32 71 24 81 13 85L7 79Q0 77 -7 79L-13 85C-24 81 -32 71 -33 56Z" fill={skin.him} />
      <path d="M-44 92Q-22 112 4 114M-60 62Q-57 74 -51 82M58 66Q55 76 49 84" fill="none" stroke={SHINE} strokeWidth={3} />
      <Mouth y={58} w={25} mood={mood} lips="#ad5b4a" />
      <circle cx={-47} cy={20} r={13} fill="#d8432b" opacity={0.24} />
      <circle cx={47} cy={20} r={13} fill="#d8432b" opacity={0.24} />
      <path {...line} strokeWidth={4.5} d="M-6 -8Q-16 16 -13 21Q-8 27 0 26Q9 27 14 20" />
      <Eyes x={33} y={-9} mood={mood} />
      {brow(mood, 34, -33)}
      <path
        d="M-78 -6C-87 -30 -93 -50 -88 -72C-99 -92 -84 -120 -62 -122C-50 -147 -16 -154 4 -144C30 -159 64 -148 76 -128C99 -127 113 -104 102 -88C115 -84 117 -68 108 -56C99 -62 94 -54 92 -46C90 -31 85 -18 78 -5L74 -40C72 -57 64 -69 52 -76C30 -65 6 -65 -14 -77C-20 -60 -35 -49 -56 -46C-49 -52 -44 -59 -43 -67C-60 -56 -72 -40 -77 -20Z"
        fill={INK}
        stroke={INK}
        strokeWidth={edge * 0.6}
      />
      <path d="M-68 -78C-54 -108 -20 -122 14 -112C-14 -110 -44 -100 -68 -78ZM12 -130C42 -138 72 -120 80 -92C62 -112 40 -122 12 -130ZM-28 -88C2 -100 44 -98 72 -78C40 -86 6 -82 -28 -88ZM84 -112Q96 -106 94 -92Q90 -104 84 -112Z" fill={SHINE} />
    </g>
  );
}

/** Goes behind the body. */
export function HerHairBack() {
  return <path d="M-74 -60C-98 0 -92 90 -108 158C-84 176 -44 174 -20 168H24C54 176 88 174 108 156C92 90 98 0 74 -60Z" fill={INK} stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
}

export function HerHead({ mood = "smile", edge = 5, shades = true }: { mood?: Mood; edge?: number; shades?: boolean }) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M-66 -30C-70 24 -56 66 -28 86Q-12 96 0 96Q12 96 28 86C56 66 70 24 66 -30C64 -92 -64 -92 -66 -30Z" fill={skin.her} stroke={INK} strokeWidth={edge} />
      <path d="M-63 0C-56 -16 -24 -22 6 -58C22 -34 44 -20 63 -4L64 -60H-64Z" fill="#c08660" />
      <circle cx={-41} cy={34} r={16} fill="#d8432b" opacity={0.26} />
      <circle cx={41} cy={34} r={16} fill="#d8432b" opacity={0.26} />
      <Mouth y={56} w={22} mood={mood} lips="#c25a4d" />
      <path {...line} strokeWidth={4.5} d="M-10 26Q-9 33 0 33Q9 33 11 25" />
      <Eyes x={30} y={6} mood={mood} lash />
      <g transform="translate(0 -1)">{brow(mood, 31, -18)}</g>
      <path
        d="M0 -113C-64 -115 -93 -66 -87 -6C-83 40 -90 88 -99 128C-82 130 -70 112 -65 90C-59 58 -72 20 -66 -4C-56 -20 -26 -28 6 -72C20 -44 42 -28 64 -10C73 18 60 58 65 90C70 112 82 130 99 128C90 88 83 40 87 -6C93 -66 64 -115 0 -113Z"
        fill={INK}
        stroke={INK}
        strokeWidth={edge * 0.6}
      />
      <path {...line} strokeWidth={4} d="M2 -66C-8 -44 -20 -34 -38 -26M10 -64C18 -46 28 -38 42 -30" />
      <path d="M-76 -28C-74 -64 -50 -88 -18 -94C-46 -80 -64 -60 -76 -28ZM76 -26C76 -56 60 -80 38 -92C56 -72 68 -54 76 -26ZM-80 30C-78 60 -82 84 -88 108C-78 84 -74 58 -80 30ZM80 34C78 62 82 86 87 106C76 84 74 60 80 34Z" fill={SHINE} />
      {shades && (
        <g transform="translate(0 -84)">
          <path d="M-68 -10Q-80 -4 -86 12M68 -10Q80 -4 86 12" fill="none" stroke={INK} strokeWidth={13} />
          <path d="M-68 -10Q-80 -4 -86 12M68 -10Q80 -4 86 12" fill="none" stroke={PAPER} strokeWidth={6} />
          <path
            d="M-70 -13Q-68 -25 -55 -25H-15Q-5 -25 -3 -14Q0 -17 3 -14Q5 -25 15 -25H55Q68 -25 70 -13L66 9Q63 22 49 22H22Q9 22 6 9L3 -4Q0 -7 -3 -4L-6 9Q-9 22 -22 22H-49Q-63 22 -66 9Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth={edge}
          />
          <path d="M-58 -14H-16L-18 5Q-20 12 -28 12H-46Q-54 12 -55 5ZM16 -14H58L55 5Q54 12 46 12H28Q20 12 18 5Z" fill="#48423d" />
          <path d="M-48 -8L-54 1M-40 -8L-49 5M26 -8L20 1M34 -8L25 5" stroke="#9d948a" strokeWidth={3.5} />
        </g>
      )}
    </g>
  );
}
