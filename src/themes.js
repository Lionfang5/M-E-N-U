import { settings } from "./settings.js";

// Picks a theme by date. Preview any theme with ?theme=halloween in the link.
export function getTheme(date = new Date()) {
  const forced = new URLSearchParams(window.location.search).get("theme") ?? settings.theme;
  if (["cozy", "christmas", "halloween"].includes(forced)) return forced;
  const m = date.getMonth() + 1;
  const d = date.getDate();
  if (m === 12 || (m === 1 && d <= 5)) return "christmas";
  if (m === 10 && d >= 20) return "halloween";
  return "cozy";
}

export const greetings = {
  cozy: "Welcome in! Want a quick tour?",
  christmas: "Merry Christmas! Come in from the cold. Want a tour?",
  halloween: "Boo! Don’t worry, I’m friendly. Want a tour?",
};
