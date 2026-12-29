import { useState } from "react";
import { menu } from "./menu.js";
import { settings } from "./settings.js";
import { getTheme, greetings } from "./themes.js";
import Cafe from "./Cafe.jsx";
import Fairy from "./Fairy.jsx";

// [icon, adventure name] for each category in menu.js
const lands = {
  "Hot food": ["🏔️", "Momo Mountains"],
  Snacks: ["🌲", "Snack Forest"],
  Bakery: ["🏰", "Bakery Castle"],
  Drinks: ["🌊", "Fizzy Falls"],
};

export default function App() {
  const [active, setActive] = useState("All");
  const tabs = ["All", ...menu.map((c) => c.name)];
  const shown = active === "All" ? menu : menu.filter((c) => c.name === active);

  const theme = getTheme();
  document.documentElement.dataset.theme = theme;

  return (
    <main>
      {theme === "christmas" &&
        Array.from({ length: 30 }, (_, i) => (
          <i key={i} className="snow" style={{ left: `${(i * 37) % 100}%`, animationDuration: `${6 + (i % 5)}s`, animationDelay: `-${i % 9}s` }} />
        ))}
      <header>
        <h1>M-E-N-U</h1>
        <Cafe theme={theme} />
        <p>Your food quest starts here.</p>
      </header>

      <nav aria-label="Food categories">
        {tabs.map((t) => (
          <button key={t} aria-pressed={active === t} onClick={() => setActive(t)}>
            {t}
          </button>
        ))}
      </nav>

      {shown.map((category) => (
        <section key={category.name} id={category.name}>
          <div className="badge">{lands[category.name]?.[0] ?? "⭐"}</div>
          <h2>{lands[category.name]?.[1] ?? category.name}</h2>
          <ul>
          {category.items.map((item) => (
              <li key={item.name}>
                <span>{item.name}</span>
                <span className="dots" />
                <span className="price">{settings.soldOut.includes(item.name) ? "Sold out" : `Rs ${item.price}`}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <Fairy greeting={greetings[theme]} names={menu.map((c) => c.name)} onStart={() => setActive("All")} />
    </main>
  );
}
