// The café front, drawn in code
export default function Cafe({ theme }) {
  const lights = ["#ff6b6b", "#8fe3c0", "#ffd166", "#7cc6ff"];
  return (
    <svg className="cafe" viewBox="0 0 320 170" aria-hidden="true">
      <rect x="30" y="45" width="260" height="120" rx="6" fill="#4a3258" />
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={`M${20 + i * 28} 45h28v22a14 14 0 0 1-28 0z`} fill={i % 2 ? "var(--text)" : "var(--accent)"} />
      ))}
      {[52, 196].map((x) => (
        <g key={x}>
          <rect x={x} y="96" width="72" height="50" rx="6" fill="#ffd98a" />
          <path d={`M${x + 36} 96v50M${x} 121h72`} stroke="#4a3258" strokeWidth="4" />
        </g>
      ))}
      <rect x="138" y="92" width="44" height="73" rx="22" fill="var(--bg)" />
      <circle cx="172" cy="130" r="3" fill="var(--mint)" />
      <path className="steam" d="M82 90q-8-8 0-16t0-14M94 90q-8-8 0-16t0-14" fill="none" stroke="#fff8" strokeWidth="3" strokeLinecap="round" />
      {theme === "christmas" &&
        Array.from({ length: 14 }, (_, i) => (
          <circle className="bulb" key={i} cx={28 + i * 20} cy={i % 2 ? 32 : 38} r="4" fill={lights[i % 4]} style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      {theme === "halloween" &&
        [118, 202].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="154" rx="13" ry="11" fill="#ff8a1f" />
            <path d={`M${x - 7} 151l4-5 3 5zM${x + 1} 151l3-5 4 5zM${x - 6} 157q6 6 12 0z`} fill="#2b1b35" />
          </g>
        ))}
    </svg>
  );
}
