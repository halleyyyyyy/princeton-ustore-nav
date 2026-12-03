# Princeton University Store — Navigation Prototype

A working prototype of the site navigation from the Princeton U-Store web strategy wireframes:

- **Desktop:** hover mega-menu with hover delay, a sliding underline, a shared member-offer strip, and a header that hides the logo row on scroll down and brings it back on scroll up.
- **Mobile (under 1024px):** full-screen drawer with drill-down sub-menus.

It's plain HTML/CSS/JS with no build step. Menu content lives in the `MENUS` array in `index.html`.

## Run locally

```bash
node serve.js
```

Then open http://localhost:4173.
