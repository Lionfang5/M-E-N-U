import { useEffect, useState } from "react";

const lines = {
  "Hot food": "Warm and filling. The momo and keema noodles live here!",
  Snacks: "Feeling peckish? Fries, burgers and corndogs.",
  Bakery: "Sweet corner! Pastries, croissants and cookies.",
  Drinks: "Thirsty? Grab a cold drink. Enjoy your meal!",
};

export default function Fairy({ greeting, names, onStart }) {
  const [step, setStep] = useState(-1); // -1 = welcome
  const [open, setOpen] = useState(true);
  const [pos, setPos] = useState({ x: 16, y: window.innerHeight - 220 });

  useEffect(() => {
    if (!open || step < 0) return;
    const el = document.getElementById(names[step]);
    el.classList.add("lit");
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    const follow = () => {
      const r = el.getBoundingClientRect();
      setPos({ x: r.right - 84, y: Math.max(r.top - 52, 8) });
    };
    follow();
    window.addEventListener("scroll", follow);
    return () => {
      el.classList.remove("lit");
      window.removeEventListener("scroll", follow);
    };
  }, [step, open]);

  function next() {
    if (step === -1) onStart();
    if (step === names.length - 1) setOpen(false);
    else setStep(step + 1);
  }

  const home = { x: 16, y: window.innerHeight - 220 };
  const at = !open || step < 0 ? home : pos;

  return (
    <>
      <button className="fairy" aria-label="Fairy guide" style={{ transform: `translate(${at.x}px, ${at.y}px)` }} onClick={() => { setStep(-1); setOpen(true); }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className="spark" style={{ left: `${(i * 23) % 90}%`, top: `${55 + (i * 17) % 45}%`, animationDelay: `${i * 0.25}s` }}>✦</span>
        ))}
        <svg viewBox="0 0 80 80">
          <g className="wings" fill="#a8f0ff" stroke="#fff" opacity=".85">
            <path d="M36 40C14 4-4 22 8 38q10 10 28 2zM36 42C10 40 8 66 22 62q10-4 14-20z" />
            <path d="M44 40C66 4 84 22 72 38q-10 10-28 2zM44 42c26-2 28 24 14 20q-10-4-14-20z" />
          </g>
          <path d="M40 40L25 66l7-3 4 7 4-6 4 6 4-7 7 3z" fill="#ff5fb0" />
          <circle cx="40" cy="30" r="15" fill="#ffe0c2" />
          <path d="M23 34Q20 10 40 11t17 23q-5-3-6-12-12 2-18-6-2 10-10 18z" fill="#ffc21f" />
          <circle cx="52" cy="13" r="6" fill="#ffc21f" />
          <g fill="#2b1b35"><ellipse cx="34" cy="31" rx="2.6" ry="3.6" /><ellipse cx="46" cy="31" rx="2.6" ry="3.6" /></g>
          <g fill="#fff"><circle cx="35" cy="29.5" r="1" /><circle cx="47" cy="29.5" r="1" /></g>
          <g fill="#ff8fa3" opacity=".7"><circle cx="29" cy="37" r="3" /><circle cx="51" cy="37" r="3" /></g>
          <path d="M36 38q4 5 8 0" fill="none" stroke="#2b1b35" strokeWidth="2" strokeLinecap="round" />
          <path d="M54 48l15-13" stroke="#fff" strokeWidth="2.5" />
          <path d="M70 24l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" fill="#ffe66d" />
        </svg>
      </button>
      {open && (
        <div className="bubble" role="status">
          <p>{step < 0 ? greeting : lines[names[step]] ?? names[step]}</p>
          <button onClick={next}>{step < 0 ? "Show me" : step === names.length - 1 ? "Done" : "Next"}</button>
          <button onClick={() => setOpen(false)}>Skip</button>
        </div>
      )}
    </>
  );
}
