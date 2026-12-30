import { Bubble, Car, Person, Scene } from "./cast";

const f = (n: number) => Number(n.toFixed(1));
const Floor = ({ y = 300 }: { y?: number }) => <path className="sc-thin" d={`M24 ${y}H576`} />;

export function Teachers() {
  return (
    <Scene label="on the left a writer sits on a tall pile of his own sales books. on the right Joe shakes a customer's hand in front of a car">
      <Floor />
      {["sell more", "sell faster", "sell now", "secrets"].map((name, i) => (
        <g key={name}>
          <rect className="sc" x={48 + (i % 2) * 10} y={272 - i * 28} width={150} height={28} rx={4} style={{ fill: i % 2 ? "var(--cover)" : undefined }} />
          <text className="sc-small" x={60 + (i % 2) * 10} y={291 - i * 28}>
            {name}
          </text>
        </g>
      ))}
      <Person x={122} y={242} s={0.8} hair="bald" legs="paper" shirt="tan" mouth="flat" left={[[34, -86], [30, -38]]} right={[[52, -84], [50, -38]]} front={[[46, -128], [44, -172]]} />
      <path className="sc-faint" d="M252 70V282" />
      <Car x={336} y={294} fill="soft" />
      <Person x={318} y={300} s={0.95} joe front={[[40, -98], [60, -106]]} />
      <Person x={436} y={300} s={0.95} flip hair="long" shirt="paper" front={[[40, -98], [60, -106]]} />
    </Scene>
  );
}

export function ThrownOut() {
  return (
    <Scene label="three doors marked school, job 40 and army. a boot kicks the young Joe out of the last one and he flies through the air">
      <Floor />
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
      <Person x={486} y={252} s={0.86} turn={62} mouth="gasp" hair="slick" shirt="paper" back={[[-44, -150], [-54, -180]]} front={[[46, -140], [62, -168]]} left={[[-34, -60], [-46, -24]]} right={[[30, -52], [54, -36]]} />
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
        { year: "1963, his first year", cars: 267 },
        { year: "1966, his fourth", cars: 614 },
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
      <p className="ch-key">one car is ten sold</p>
    </div>
  );
}

export function MirrorAndRoot() {
  return (
    <Scene label="on the left a man tells the mirror he is a winner while his reflection looks sad. on the right he pulls a weed out of the ground with its whole root">
      <path className="sc-thin" d="M24 300H284" />
      <Bubble x={26} y={28} w={146} tail={92}>
        I&apos;m a winner
      </Bubble>
      <Person x={84} y={300} s={0.9} shirt="soft" mouth="grin" front={[[44, -110], [40, -148]]} />
      <rect className="sc" x={176} y={92} width={98} height={208} rx={46} />
      <Person x={226} y={296} s={0.8} flip shirt="soft" mouth="sad" />
      <path className="sc-faint" d="M190 150L212 118M192 172L232 114" />

      <path className="sc" d="M316 226H580V330Q580 336 574 336H322Q316 336 316 330Z" style={{ fill: "var(--cover)" }} />
      <path className="sc-root" d="M494 226C494 250 486 262 492 282C496 298 484 308 488 324M492 250C510 258 520 256 534 270M490 274C474 278 466 290 450 292M492 292C510 296 520 306 534 308M493 240C478 244 470 246 458 256" />
      <path className="sc-thin" d="M494 226V168" />
      <path className="sc" d="M494 180Q470 178 464 156Q488 154 494 180ZM494 172Q518 168 522 146Q498 146 494 172ZM494 164Q484 144 494 128Q506 144 494 164Z" style={{ fill: "var(--accent-soft)" }} />
      <Person x={428} y={222} s={0.78} turn={-8} shirt="soft" mouth="flat" back={[[30, -84], [74, -44]]} front={[[46, -92], [76, -56]]} left={[[-26, -40], [-30, -6]]} right={[[20, -44], [16, -6]]} />
    </Scene>
  );
}

const stops = [
  ["before you meet", "the work that brings them to you."],
  ["face to face", "you show, they try, they decide."],
  ["they sign and pay", "the part everyone calls the sale."],
  ["the car drives off", "stop here and you lose the next one."],
  ["they come back", "years later, asking for you by name."],
];

export function SaleLoop() {
  const road = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    return [f(300 + 238 * Math.cos(a)), f(176 - 116 * Math.sin(a))];
  };
  return (
    <>
      <Scene label="a road that runs in a loop around Joe, who waves at a car leaving at the top while another car returns at the bottom. five numbered stops sit on the road">
        <ellipse cx={300} cy={176} rx={238} ry={116} fill="none" stroke="var(--ink)" strokeWidth={47} />
        <ellipse cx={300} cy={176} rx={238} ry={116} fill="none" stroke="var(--cover)" strokeWidth={42} />
        <ellipse cx={300} cy={176} rx={238} ry={116} fill="none" stroke="var(--sheet)" strokeWidth={2.5} strokeDasharray="14 12" />
        <Car x={232} y={72} s={0.46} />
        <Car x={436} y={296} s={0.46} flip />
        <rect className="sc" x={334} y={150} width={128} height={92} rx={4} />
        <path className="sc" d="M326 150H470L460 128H336Z" style={{ fill: "var(--accent-soft)" }} />
        <path className="sc-thin" d="M350 242V178H384V242M400 178H446V214H400Z" />
        <Person x={272} y={244} s={0.68} joe front={[[48, -150], [44, -192]]} mouth="grin" />
        {[180, 128, 68, 12, 246].map((deg, i) => {
          const [x, y] = road(deg);
          return (
            <g key={deg}>
              <circle className="sc" cx={x} cy={y} r={18} style={{ fill: i === 2 ? "var(--accent)" : undefined }} />
              <text x={x} y={y + 7} textAnchor="middle" className={i === 2 ? "sc-on" : undefined}>
                {i + 1}
              </text>
            </g>
          );
        })}
      </Scene>
      <ol className="ch-stops">
        {stops.map(([name, text], i) => (
          <li key={name}>
            <span className="rd-n">{i + 1}</span>
            <span>
              <strong>{name}.</strong> {text}
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}

export function Field() {
  const leaf = (x: number, y: number, k: number) => `M${x} ${y}Q${x - 22 * k} ${y - 2} ${x - 26 * k} ${y - 20 * k}Q${x - 4} ${y - 20 * k} ${x} ${y}ZM${x} ${y - 10}Q${x + 22 * k} ${y - 12} ${x + 26 * k} ${y - 30 * k}Q${x + 4} ${y - 30 * k} ${x} ${y - 10}Z`;
  return (
    <Scene label="Joe drops seeds in a field. each plant to his right is taller, and the last ones have grown cars">
      <path className="sc" d="M20 262H580V326Q580 332 574 332H26Q20 332 20 326Z" style={{ fill: "var(--cover)" }} />
      <Person x={78} y={258} s={0.86} joe front={[[44, -112], [58, -96]]} right={[[22, -42], [24, -6]]} />
      {[186, 202, 218].map((y, i) => (
        <circle key={y} className="sc-ink" cx={130 + i * 3} cy={y} r={3.5} />
      ))}
      <path className="sc-ink" d="M122 262Q136 282 150 262Z" />
      <path className="sc-thin" d="M206 262V240M286 262V204M376 262V174M496 262V150" />
      <path className="sc" style={{ fill: "var(--accent-soft)" }} d={leaf(206, 248, 0.6) + leaf(286, 232, 0.9) + leaf(376, 236, 1) + leaf(376, 206, 0.8) + leaf(496, 238, 1.1) + leaf(496, 204, 0.9)} />
      <ellipse className="sc" cx={376} cy={166} rx={12} ry={16} style={{ fill: "var(--accent)" }} />
      <Car x={446} y={150} s={0.46} />
      <path className="sc-faint sc-dash" d="M494 88C460 26 210 14 122 40" />
      <path className="sc-faint" d="M134 28L120 41L138 46" />
      <text x={308} y={56} textAnchor="middle">
        then plant again
      </text>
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
    <Scene label="ten people queue to see Joe. six wear red-tinted shirts because they have bought from him before">
      <Floor />
      <Person x={66} y={290} s={0.8} joe mouth="grin" front={[[44, -128], [56, -158]]} />
      <path className="sc" d="M24 226H118V300H24Z" style={{ fill: "var(--cover)" }} />
      <Bubble x={150} y={62} w={132} tail={176}>
        is Joe in?
      </Bubble>
      {queue
        .map((p, i) => (
          <Person key={i} x={176 + i * 42} y={300 + (i % 2) * 8} s={0.7 + (i % 3) * 0.05} flip hair={p.hair} shirt={p.again ? "soft" : "paper"} legs={i % 3 === 1 ? "paper" : "tan"} mouth={p.again ? "smile" : "flat"} />
        ))
        .reverse()}
    </Scene>
  );
}

export function BothWin() {
  return (
    <Scene label="Joe and a customer stand on one podium with two first places. he holds up the money, she holds up the car key">
      <Floor />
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
        y={230}
        s={0.86}
        flip
        joe
        mouth="grin"
        front={[[48, -150], [44, -196]]}
        held={<path className="sc" style={{ fill: "var(--accent-soft)" }} d="M22 -230H72V-202H22ZM40 -216A7 7 0 1 0 54 -216A7 7 0 1 0 40 -216Z" />}
        back={[[-40, -112], [-56, -126]]}
      />
      <Person
        x={364}
        y={230}
        s={0.86}
        hair="long"
        shirt="paper"
        mouth="grin"
        front={[[48, -150], [44, -192]]}
        held={<path className="sc" d="M34 -212A11 11 0 1 1 54 -212L54 -210H88V-201H82V-194H75V-201H54A11 11 0 0 1 34 -204Z" />}
        back={[[-40, -112], [-56, -126]]}
      />
      {[[120, 90], [150, 150], [96, 190], [470, 84], [498, 160], [446, 200], [300, 34], [262, 26], [540, 120], [62, 130]].map(([x, y], i) => (
        <rect key={i} className={i % 2 ? "sc-ink" : "sc-red"} x={x} y={y} width={10} height={5} transform={`rotate(${i * 37} ${x} ${y})`} />
      ))}
    </Scene>
  );
}

export function TryIt() {
  return (
    <Scene label="on the left a customer grins behind the wheel of a car. on the right another lies on a mattress in a shop with eyes on the ceiling">
      <Floor />
      <Car x={36} y={294} s={1.04}>
        <circle className="sc" cx={128} cy={-62} r={11} />
        <path className="sc-ink" d="M117 -62Q116 -76 129 -75Q140 -74 139 -64Q132 -70 117 -62Z" />
        <path className="sc-thin" d="M129 -58Q133 -54 137 -58M146 -54L140 -66" />
      </Car>
      <path className="sc-thin" d="M8 226H28M2 248H26M10 270H24" />
      <Bubble x={150} y={118} w={96} tail={174}>
        ooh
      </Bubble>
      <path className="sc-faint" d="M298 70V282" />
      <path className="sc" d="M334 246H572V282H334Z" />
      <path className="sc" d="M326 184H340V300H326ZM566 262H578V300H566Z" style={{ fill: "var(--cover)" }} />
      <path className="sc" d="M342 226Q342 218 352 218H388Q396 218 396 226V246H342Z" />
      <Person x={456} y={312} s={0.88} turn={-90} hair="curly" shirt="soft" back={[[-30, -112], [-20, -84]]} front={[[26, -112], [18, -84]]} />
      <path className="sc-faint" d="M346 264H560" />
      <Bubble x={384} y={112} w={104} tail={404}>
        sold
      </Bubble>
    </Scene>
  );
}

export function LookCloser() {
  return (
    <Scene label="a reader holds a magnifying glass up to a framed number one award">
      <Floor />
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
        hair="bun"
        shirt="soft"
        mouth="flat"
        front={[[56, -100], [76, -130]]}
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
