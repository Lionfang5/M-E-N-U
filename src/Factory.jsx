// Background: fairies baking cakes. Three factory floors.
function Gear({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="gear">
        <circle r="20" fill="none" stroke="var(--mint)" strokeWidth="10" strokeDasharray="8 7.7" />
        <circle r="15" fill="var(--card)" />
        <circle r="5" fill="var(--mint)" />
      </g>
    </g>
  );
}

function Baker({ x, y, dress, delay }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="baker" style={{ animationDelay: delay }}>
        <g className="flutter" fill="#bdf3ff" opacity=".8">
          <ellipse cx="-13" cy="4" rx="12" ry="7" transform="rotate(30 -13 4)" />
          <ellipse cx="13" cy="4" rx="12" ry="7" transform="rotate(-30 13 4)" />
        </g>
        <path d="M0 6L-10 28h20z" fill={dress} />
        <circle r="9" fill="#ffe0c2" />
        <path d="M-9-5q-4-14 9-11 13-3 9 11z" fill="#fff" />
        <path d="M5 12l14 14" stroke="#fff" strokeWidth="3" />
        <circle className="drip" cx="20" cy="29" r="3" fill="#ff8fc7" />
      </g>
    </g>
  );
}

function Floor({ y, reverse }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <g className={reverse ? "belt back" : "belt"}>
        {[-200, -100, 0, 100, 200, 300, 400, 500].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <rect y="-22" width="44" height="22" rx="4" fill="#c98a52" />
            <path d="M0-22q5-12 11 0t11 0 11 0 11 0v4q-22 8-44 0z" fill="#ff8fc7" />
            <circle cx="22" cy="-32" r="5" fill="#ff4d6d" />
          </g>
        ))}
      </g>
      <rect width="400" height="14" fill="#6b5478" />
      <path className="tread" d="M0 7h400" stroke="#2b1b35" strokeWidth="6" strokeDasharray="10 10" />
      <Gear x={30} y={36} />
      <Gear x={370} y={36} />
    </g>
  );
}

export default function Factory() {
  return (
    <svg className="factory" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {[220, 480, 740].map((y, i) => (
        <g key={y}>
          <Floor y={y} reverse={i === 1} />
          <Baker x={90} y={y - 90} dress="#ff8fc7" delay="0s" />
          <Baker x={300} y={y - 110} dress="#8fe3c0" delay="-1s" />
        </g>
      ))}
    </svg>
  );
}
