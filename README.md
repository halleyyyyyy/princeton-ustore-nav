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

## Product detail page prototype

`pdp/` is the product detail page from the PDP frames in Figma, open at http://localhost:4173/pdp/.

- Uses the homepage nav with the wordmark already in place (the orange "Est. 1905" is homepage-only) and no underline on the centre links.
- The gallery sticks while the purchase column scrolls, and zooms toward the cursor on desktop hover.
- Once Add To Bag scrolls off screen, a sticky add-to-bag bar slides in where the nav was.
- Product cards slide their button up from below on hover.
- A "State" picker in the bottom-left corner switches between the designed states: standard, sale, sold out (Notify Me opens the email field), select store, pickup unavailable, both bundles, personalization (single and multi-field, with a live preview), and signed in as a member (`?state=signed-in`: greeting in the header, member price applied everywhere). Link to one with `?state=soldout` and so on.

## Homepage prototype

`homepage/` is a styled homepage built from the HP_1 frames in Figma, open at http://localhost:4173/homepage/.

- Fixed hero that the rest of the page slides up over. The pencil banner scrolls away first, then the hero sticks under the nav.
- When the full-width logo slides under the nav, "Est. 1905" rides out and the two-line wordmark rises in letter by letter, tied to scroll. Scrolled, it reads "THE U STORE"; on desktop hover the whole name fills in black.
- Type is Acumin VF (SemiCondensed, width axis 90) and ITC Cheltenham Std, loaded from fonts installed on this Mac. A shared build needs an Adobe Fonts web project.
