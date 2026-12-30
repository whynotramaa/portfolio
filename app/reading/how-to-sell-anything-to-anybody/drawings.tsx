const f = (n: number) => Number(n.toFixed(1));

/** Cars sold in his first and fourth year. One square is ten cars. */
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
          <div className="ch-squares" aria-hidden="true">
            {Array.from({ length: Math.round(row.cars / 10) }, (_, i) => (
              <span key={i} />
            ))}
          </div>
        </div>
      ))}
      <p className="ch-key">one square is ten vehicles</p>
    </div>
  );
}

const stops = [
  ["before you meet", "the work that brings them to you."],
  ["face to face", "you listen, you show, they decide."],
  ["they sign and pay", "the part everyone calls the sale."],
  ["the car drives off", "most sellers stop here. he kept going."],
  ["they come back", "years later, asking for you by name."],
];

export function SaleLoop() {
  const at = (deg: number, r = 150) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return [f(190 + r * Math.cos(a)), f(190 + r * Math.sin(a))];
  };
  const [ax, ay] = at(108);
  const [bx, by] = at(180);
  return (
    <div className="ch-loop">
      <svg viewBox="0 0 380 380" role="img" aria-label="a loop with five stops. only a short arc, from meeting to signing, is what most people call the sale">
        <circle className="ch-line" cx={190} cy={190} r={150} />
        <path className="ch-arc" d={`M${ax} ${ay}A150 150 0 0 1 ${bx} ${by}`} />
        <path className="ch-line" d={`M${at(323)[0] - 11} ${at(323)[1] + 1}L${at(323)[0]} ${at(323)[1]}L${at(323)[0] - 2} ${at(323)[1] + 11}`} />
        {stops.map(([name], i) => {
          const [x, y] = at(i * 72);
          return (
            <g key={name}>
              <circle className={i === 2 ? "ch-stop ch-stop-on" : "ch-stop"} cx={x} cy={y} r={23} />
              <text x={x} y={y + 7} textAnchor="middle" className={i === 2 ? "ch-on" : undefined}>
                {i + 1}
              </text>
            </g>
          );
        })}
      </svg>
      <ol>
        {stops.map(([name, text], i) => (
          <li key={name} data-on={i === 2 ? "" : undefined}>
            <span className="rd-n">{i + 1}</span>
            <span>
              <strong>{name}</strong>
              {text}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

const W = 640;
const COLS = 9;
const X = (c: number) => f(24 + (c * (W - 48)) / (COLS - 1));

/** Each row is one customer. Open circle: a seed. Filled circle: a sale, which is also the next seed. */
function Rows({ rows }: { rows: { start: number; stops: number[] }[] }) {
  return (
    <svg viewBox={`0 0 ${W} ${rows.length * 44}`} aria-hidden="true">
      <path className="ch-grid" d={Array.from({ length: COLS }, (_, c) => `M${X(c)} 0V${rows.length * 44}`).join("")} />
      {rows.map((row, i) => {
        const y = 22 + i * 44;
        return (
          <g key={i}>
            <path className="ch-line" d={`M${X(row.start)} ${y}H${X(row.stops[row.stops.length - 1])}`} />
            <circle className="ch-stop" cx={X(row.start)} cy={y} r={7} />
            {row.stops.map((c) => (
              <circle key={c} className="ch-stop ch-stop-on" cx={X(c)} cy={y} r={11} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

export function Planting() {
  return (
    <div className="ch-planting">
      <p>you plant once, harvest once, then wait.</p>
      <Rows rows={[{ start: 0, stops: [3] }]} />
      <p>you plant after every sale, so something is always ready.</p>
      <Rows
        rows={[
          { start: 0, stops: [3, 6] },
          { start: 1, stops: [4, 7] },
          { start: 2, stops: [5, 8] },
        ]}
      />
      <p className="ch-key">
        <span>
          <i className="ch-seed" /> a seed
        </span>
        <span>
          <i className="ch-seed ch-seed-on" /> a sale, which plants the next one
        </span>
      </p>
    </div>
  );
}

export function SixInTen() {
  return (
    <>
      <div className="ch-people" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <svg key={i} viewBox="0 0 40 56" data-on={i < 6 ? "" : undefined}>
            <circle cx={20} cy={14} r={10} />
            <path d="M3 54V46A17 15 0 0 1 37 46V54Z" />
          </svg>
        ))}
      </div>
      <p className="ch-key">in red, the ones who had bought from him before</p>
    </>
  );
}

export function TwoOrders() {
  return (
    <div className="ch-orders">
      {[
        { name: "the usual advice", steps: ["get the right words", "repeat them daily", "hope they stick"] },
        { name: "his order", steps: ["spot the wrong belief", "see why you keep it", "build your own"] },
      ].map((row, i) => (
        <div key={row.name} data-on={i === 1 ? "" : undefined}>
          <p>{row.name}</p>
          <ol>
            {row.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
