# How this project works

## The pieces
- **HTML** (`index.html`): one empty `<div id="root">`. React fills it.
- **CSS** (`styles.css`, `adventure.css`): colours, layout, animation.
- **JavaScript**: the data and logic.
- **React**: builds the page from small functions called components.
- **Vite**: runs the project (`npm run dev`) and builds it (`npm run build`).

## Files in src
| File | Job |
|---|---|
| main.jsx | Puts `App` on the page and loads the CSS |
| App.jsx | The menu page |
| menu.js | Food names and prices |
| settings.js | Theme choice and sold-out items |
| themes.js | Picks a theme from the date |
| Cafe.jsx | Café drawing made with SVG |
| Fairy.jsx | The guide |

## Ideas to study, in this order
1. **JSX**: HTML-like code in JavaScript. `{price}` shows a value.
2. **map**: `menu.map(...)` turns each item into a row. `key` helps React tell rows apart.
3. **Props**: `<Cafe theme={theme} />` passes data into a component.
4. **State**: `useState("All")` remembers the chosen tab. Changing it redraws the page.
5. **Effects**: `useEffect` in `Fairy.jsx` scrolls to a section after the tour step changes.
6. **CSS variables**: `--bg`, `--accent`. A theme only changes these.
7. **Flexbox**: lines up the tabs and price rows.
8. **Animation**: `@keyframes` describes movement, `animation` plays it.

## Try it yourself
- Add a food item in `menu.js`.
- Change `--accent` in `styles.css`.
- Add a Tihar theme: colours in `styles.css`, then its name and greeting in `themes.js`.
