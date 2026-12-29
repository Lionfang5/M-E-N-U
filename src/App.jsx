import { useState } from "react";
import { menu } from "./menu.js";

export default function App() {
  const [active, setActive] = useState("All");
  const tabs = ["All", ...menu.map((c) => c.name)];
  const shown = active === "All" ? menu : menu.filter((c) => c.name === active);

  return (
    <main>
      <header>
        <h1>M-E-N-U</h1>
        <p>Pull up a chair. Here’s what we’re making.</p>
      </header>

      <nav aria-label="Food categories">
        {tabs.map((t) => (
          <button key={t} aria-pressed={active === t} onClick={() => setActive(t)}>
            {t}
          </button>
        ))}
      </nav>

      {shown.map((category) => (
        <section key={category.name}>
          <h2>{category.name}</h2>
          <ul>
            {category.items.map((item) => (
              <li key={item.name}>
                <span>{item.name}</span>
                <span className="dots" />
                <span className="price">Rs {item.price}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
