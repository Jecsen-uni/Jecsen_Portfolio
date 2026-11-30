# Jecsen portfolio

A static portfolio inspired by https://www.howardfgoh.com/. It presents Jecsen as a Computer Science student with interests across programming, web development, databases, and computer systems. Content comes from Jecsen's résumé. The homepage highlights selected projects, and the All Projects page shows the full collection.

The page includes responsive navigation, active section links, light and dark themes with soft blue gradients, education, experience, skills, and contact links. The View CV button opens the user's Google Drive folder in a new tab. Montserrat is loaded from Google Fonts, with a system font fallback.

## Files

- `dist/index.html` — page content and structure
- `dist/styles.css` — colors, layout, typography, and responsive rules
- `dist/script.js` — theme switch and navigation menu

The introduction mounts the React Bits Lanyard component supplied by the user, using React and Three.js. Its source is in `src/Lanyard.jsx`; `src/lanyard-entry.jsx` configures it. The front uses the supplied portrait, with card and strap assets in `dist/assets/`. The component supports dragging, click-to-flip, keyboard flipping, and reduced motion, with a static portrait fallback when WebGL is unavailable. The back uses a centered J. logo and IT Dev & Eng text. Instruction text below the lanyard is hidden.

Run `npm install`, then `npm run build` after changing the lanyard source. This bundles React, Three.js, the component, and its CSS into `dist/assets/`. Serve `dist` with any static HTTP server to preview the portfolio.
