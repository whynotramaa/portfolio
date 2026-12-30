import { Car, Person, Scene } from "./cast";
import { HerHead } from "./faces";

const AtTheWheel = () => (
  <>
    <clipPath id="window">
      <path d="M114 -90H137L157 -53H114Z" />
    </clipPath>
    <g clipPath="url(#window)">
      <g transform="translate(130 -64) scale(0.14)">
        <HerHead mood="grin" edge={9} />
      </g>
    </g>
  </>
);


export function Teachers() {
  return (
    <Scene label="on the left a writer sits on a tall pile of his own sales books. on the right Joe shakes a customer's hand in front of a car">
      {["sell more", "sell faster", "sell now", "secrets"].map((name, i) => (
        <g key={name}>
          <rect className="sc" x={48 + (i % 2) * 10} y={272 - i * 28} width={150} height={28} rx={4} style={{ fill: i % 2 ? "var(--cover)" : undefined }} />
          <text className="sc-small" x={60 + (i % 2) * 10} y={291 - i * 28}>
            {name}
          </text>
        </g>
      ))}
      <Person x={122} y={242} s={0.8} hair="bald" legs="paper" shirt="tan" mouth="flat" nod={-6} left={[[34, -86], [30, -38]]} right={[[52, -84], [50, -38]]} front={[[46, -128], [44, -172]]} />
      <Car x={318} y={284} s={1.2} fill="soft" />
      <Person x={318} y={300} s={1.02} who="him" mouth="grin" front={[[40, -98], [60, -106]]} />
      <Person x={436} y={300} s={1.02} flip who="her" front={[[40, -98], [60, -106]]} />
    </Scene>
  );
}

export function ThrownOut() {
  return (
    <Scene tint label="three doors marked school, job 40 and army. a boot kicks the young Joe out of the last one and he flies through the air">
      {["school", "job 40", "army"].map((name, i) => (
        <g key={name}>
          <rect className="sc" x={36 + i * 104} y={130} width={84} height={170} rx={4} style={{ fill: i === 2 ? "var(--ink)" : "var(--cover)" }} />
          {i < 2 && <circle className="sc" cx={106 + i * 104} cy={220} r={5} />}
          <text x={78 + i * 104} y={114} textAnchor="middle">
            {name}
          </text>
        </g>
      ))}
      <path d="M262 226Q296 214 334 222" fill="none" stroke="var(--sheet)" strokeWidth={24} />
      <path d="M262 226Q296 214 334 222" fill="none" stroke="var(--cover)" strokeWidth={18} />
      <path className="sc" d="M326 238V212Q340 208 341 192V176Q341 166 351 166Q361 166 361 178V240Q361 246 354 246H334Q326 246 326 238Z" style={{ fill: "var(--accent)" }} />
      <path className="sc-thin" d="M352 168V245" />
      <path className="sc-thin" d="M374 176L390 166M376 200H396M374 224L390 234" />
      <path className="sc-faint sc-dash" d="M400 200Q430 130 474 122" />
      <Person x={466} y={252} s={0.86} turn={62} mouth="gasp" who="him" back={[[-44, -150], [-54, -180]]} front={[[46, -140], [62, -168]]} left={[[-34, -60], [-46, -24]]} right={[[30, -52], [54, -36]]} />
      <path className="sc-thin" d="M540 292L552 280M560 296L574 290M528 286L530 270" />
    </Scene>
  );
}

const CAR = "M0 -22Q0 -48 24 -50L44 -52L68 -84Q72 -90 80 -90H138Q146 -90 151 -84L174 -52Q214 -48 216 -30V-20Q216 -14 208 -14H8Q0 -14 0 -22Z";

/** Vehicles sold in his first and fourth year. One small car is ten. */
export function Growth() {
  return (
    <div className="ch-growth">
      {[
        { year: "in 1963, his first year", cars: 267 },
        { year: "in 1966, his fourth", cars: 614 },
      ].map((row) => (
        <div key={row.year}>
          <p>
            <strong>{row.cars}</strong> {row.year}
          </p>
          <div className="ch-cars" aria-hidden="true">
            {Array.from({ length: Math.round(row.cars / 10) }, (_, i) => (
              <svg key={i} viewBox="-6 -96 228 108">
                <path d={CAR} />
                <circle cx={46} cy={-12} r={20} />
                <circle cx={170} cy={-12} r={20} />
              </svg>
            ))}
          </div>
        </div>
      ))}
      <p className="ch-key">Cars and trucks together. Each one drawn stands for ten.</p>
    </div>
  );
}

export function MirrorAndRoot() {
  return (
    <Scene ground={228} label="on the left a man beams at a mirror while his reflection looks sad. on the right he pulls a weed out of the ground, and its red root runs deep">
      <Person x={78} y={236} s={0.84} who="him" mouth="grin" nod={-6} back={[[-46, -122], [-22, -96]]} front={[[42, -124], [30, -158]]} />
      <path className="sc" d="M160 236V92Q160 36 212 36Q264 36 264 92V236Z" style={{ fill: "var(--cover)" }} />
      <path className="sc" d="M170 236V94Q170 46 212 46Q254 46 254 94V236Z" />
      <Person x={213} y={234} s={0.72} flip who="him" mouth="sad" nod={12} />
      <path className="sc-faint" d="M180 128L200 92M184 146L212 96" />
      <path className="sc-root" d="M494 228C494 252 486 264 492 284C496 300 484 312 490 336M492 250C514 260 524 256 544 274C552 280 562 280 574 288M490 276C470 280 462 294 442 296M492 298C512 302 522 312 540 316M493 240C474 246 462 246 446 260C438 266 430 266 420 272" />
      <path className="sc-thin" d="M494 228V160" />
      <path className="sc" d="M494 184Q466 182 458 156Q488 154 494 184ZM494 176Q524 172 530 146Q500 146 494 176ZM494 164Q480 138 494 118Q510 138 494 164Z" style={{ fill: "var(--accent-soft)" }} />
      <Person x={414} y={224} s={0.82} turn={-7} who="her" mouth="flat" back={[[34, -98], [88, -66]]} front={[[46, -104], [92, -82]]} left={[[-28, -40], [-32, -6]]} right={[[22, -44], [18, -6]]} />
    </Scene>
  );
}

export function SaleLoop() {
  return (
    <Scene tint ground={400} label="a road loops around a small showroom. Joe stands in the middle and waves at a car leaving at the top, while another car comes back along the bottom">
      <ellipse cx={300} cy={176} rx={252} ry={122} fill="none" stroke="var(--ink)" strokeWidth={53} />
      <ellipse cx={300} cy={176} rx={252} ry={122} fill="none" stroke="var(--cover)" strokeWidth={48} />
      <ellipse cx={300} cy={176} rx={252} ry={122} fill="none" stroke="var(--sheet)" strokeWidth={3} strokeDasharray="15 13" />
      <Car x={300} y={72} s={0.72}>
        <AtTheWheel />
      </Car>
      <Car x={330} y={306} s={0.6} flip fill="paper" />
      <rect className="sc" x={316} y={134} width={150} height={104} rx={4} />
      <path className="sc" d="M306 136H476L464 108H318Z" style={{ fill: "var(--accent)" }} />
      <path className="sc-thin" d="M332 238V166H372V238M390 166H450V208H390ZM420 166V208" />
      <circle className="sc-ink" cx={365} cy={204} r={2} />
      <Person x={232} y={248} s={0.72} who="him" mouth="grin" nod={-8} front={[[48, -150], [44, -196]]} />
      <path className="sc" style={{ fill: "var(--accent-soft)" }} d="M146 238Q124 236 126 214Q118 194 138 188Q152 172 166 188Q184 194 176 214Q178 236 158 238Z" />
      <path className="sc-thin" d="M152 250V206M152 224L164 212" />
    </Scene>
  );
}

export function Field() {
  const leaf = (x: number, y: number, k: number) => `M${x} ${y}Q${x - 22 * k} ${y - 2} ${x - 26 * k} ${y - 20 * k}Q${x - 4} ${y - 20 * k} ${x} ${y}ZM${x} ${y - 10}Q${x + 22 * k} ${y - 12} ${x + 26 * k} ${y - 30 * k}Q${x + 4} ${y - 30 * k} ${x} ${y - 10}Z`;
  return (
    <Scene ground={262} label="Joe drops seeds in a field. each plant to his right is taller, and the last one has grown a car, and a customer reaches for it">
      <Person x={70} y={262} s={0.9} who="him" nod={10} front={[[44, -112], [58, -96]]} right={[[22, -42], [24, -6]]} />
      {[186, 202, 218].map((y, i) => (
        <circle key={y} className="sc-ink" cx={124 + i * 3} cy={y} r={3.5} />
      ))}
      <path className="sc-ink" d="M116 262Q130 282 144 262Z" />
      <path className="sc-thin" d="M186 262V240M252 262V204M326 262V174M432 262V146" />
      <path className="sc" style={{ fill: "var(--accent-soft)" }} d={leaf(186, 248, 0.6) + leaf(252, 232, 0.9) + leaf(326, 236, 1) + leaf(326, 206, 0.8) + leaf(432, 238, 1.1) + leaf(432, 204, 0.9)} />
      <ellipse className="sc" cx={326} cy={166} rx={12} ry={16} style={{ fill: "var(--accent)" }} />
      <Person x={548} y={262} s={0.9} flip who="her" mouth="grin" nod={-4} back={[[36, -120], [62, -112]]} front={[[40, -108], [60, -96]]} />
      <Car x={366} y={148} s={0.62} />
      <path className="sc-faint" d="M40 292H72M180 310H206M270 288H300M396 312H430M520 292H556" />
    </Scene>
  );
}

const queue = [
  { again: true, hair: "long" },
  { again: true, hair: "bald" },
  { again: false, hair: "curly" },
  { again: true, hair: "short" },
  { again: true, hair: "bun" },
  { again: false, hair: "long" },
  { again: true, hair: "curly" },
  { again: false, hair: "short" },
  { again: true, hair: "long" },
  { again: false, hair: "bun" },
] as const;

export function Queue() {
  return (
    <Scene tint label="ten people queue to see Joe. six wear red-tinted shirts because they have bought from him before">
      <Person x={74} y={300} s={0.94} who="him" mouth="grin" front={[[44, -128], [56, -158]]} />
      <path className="sc" d="M18 204H132V216H124V306H26V216H18Z" style={{ fill: "var(--cover)" }} />
      {queue
        .map((p, i) => (
          <Person key={i} x={176 + i * 43} y={304 + (i % 2) * 14} s={0.78 + ((i * 7) % 5) * 0.045} flip who={i === 0 ? "her" : undefined} tint={["#8a5a3c", "#eec7a2", "#b57b52", "#dba57c"][i % 4]} hair={p.hair} shirt={p.again ? "soft" : "paper"} legs={i % 3 === 1 ? "paper" : "tan"} mouth={i === 0 ? "grin" : p.again ? "smile" : "flat"} nod={((i * 5) % 7) - 3} front={i === 0 ? [[40, -128], [54, -152]] : undefined} />
        ))
        .reverse()}
    </Scene>
  );
}

export function BothWin() {
  return (
    <Scene label="Joe and a customer stand on one podium with two first places. he holds up the money, she holds up the car key">
      {[172, 300].map((x) => (
        <g key={x}>
          <path className="sc" d={`M${x} 236H${x + 128}V300H${x}Z`} style={{ fill: "var(--cover)" }} />
          <text className="sc-big" x={x + 64} y={282} textAnchor="middle">
            1
          </text>
        </g>
      ))}
      <Person
        x={236}
        y={234}
        s={0.88}
        flip
        who="him"
        mouth="grin"
        front={[[56, -142], [60, -186]]}
        held={<path className="sc" style={{ fill: "var(--accent-soft)" }} d="M40 -220H94V-190H40ZM60 -205A7 7 0 1 0 74 -205A7 7 0 1 0 60 -205Z" />}
        back={[[-40, -112], [-56, -126]]}
      />
      <Person
        x={364}
        y={234}
        s={0.88}
        who="her"
        mouth="grin"
        front={[[56, -142], [60, -184]]}
        held={<path className="sc" transform="translate(16 8)" d="M34 -212A11 11 0 1 1 54 -212L54 -210H88V-201H82V-194H75V-201H54A11 11 0 0 1 34 -204Z" />}
        back={[[-40, -112], [-56, -126]]}
      />
    </Scene>
  );
}

export function TryIt() {
  return (
    <Scene tint top={96} label="on the left a customer grins behind the wheel of a car. on the right another lies on a mattress in a shop with eyes on the ceiling">
      <Car x={28} y={296} s={1.28}>
        <AtTheWheel />
      </Car>
      <path className="sc-thin" d="M2 214H24M-6 240H22M6 266H20" />
      <path className="sc" d="M334 246H572V282H334Z" />
      <path className="sc" d="M326 184H340V300H326ZM566 262H578V300H566Z" style={{ fill: "var(--cover)" }} />
      <path className="sc" d="M342 226Q342 218 352 218H388Q396 218 396 226V246H342Z" />
      <Person x={456} y={312} s={0.86} turn={-90} who="him" back={[[-30, -112], [-20, -84]]} front={[[26, -112], [18, -84]]} />
      <path className="sc-faint" d="M346 264H560" />
    </Scene>
  );
}

export function LookCloser() {
  return (
    <Scene label="a reader holds a magnifying glass up to a framed number one award">
      <rect className="sc" x={316} y={54} width={218} height={176} rx={6} style={{ fill: "var(--cover)" }} />
      <rect className="sc" x={332} y={70} width={186} height={144} rx={3} />
      <text className="sc-big" x={436} y={138} textAnchor="middle">
        no. 1
      </text>
      <path className="sc-faint" d="M388 160H490M404 176H474" />
      <path className="sc" d="M480 192L474 226L487 217L500 226L494 192Z" style={{ fill: "var(--accent)" }} />
      <circle className="sc" cx={487} cy={190} r={15} style={{ fill: "var(--accent-soft)" }} />
      <Person
        x={196}
        y={300}
        who="her"
        mouth="flat"
        nod={-6} front={[[56, -100], [76, -130]]}
        held={
          <>
            <path d="M74 -128L104 -152" stroke="var(--ink)" strokeWidth={12} strokeLinecap="round" />
            <circle className="sc" cx={134} cy={-176} r={38} strokeWidth={6} />
            <text className="sc-big" x={134} y={-162} textAnchor="middle">
              ?
            </text>
          </>
        }
      />
    </Scene>
  );
}
