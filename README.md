# Princeton University Store — Navigation Prototype

A working prototype of the site navigation from the Princeton U-Store web strategy wireframes:

- **Desktop:** hover mega-menu with hover delay, a sliding underline, a shared member-offer strip, and a header that hides the logo row on scroll down and brings it back on scroll up.
- **Mobile (under 1024px):** full-screen drawer with drill-down sub-menus.

It's plain HTML/CSS/JS with no build step. This navigation prototype lives at `nav.html`, and its menu content is in the `MENUS` array there.

The root URL opens the product detail page (`pdp/`); use the Page picker in the bottom-left to switch pages.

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

## Product listing page prototype

`plp/` is the Sweatshirts listing page from the PLP frames in Figma, open at http://localhost:4173/plp/.

- The category cards use the homepage carousel: arrow buttons appear on hover, and an arrow slides in beside the label. The cards flex so the next one always bleeds 70px off the right edge (215px cards at 1440).
- Product cards slide Quick Shop, What's Included or Sold Out up over the price on hover. On mobile the button is always showing.
- Filters open from the right with Apply and Clear pinned to the bottom of the viewport.
- Quick shop is a right-hand drawer on desktop and a sheet that pushes up from the bottom on mobile. Add To Bag pins to the bottom of the panel only when the content scrolls.
- The "State" picker covers: standard, filters open, filtered, quick shop, and quick shop for a bundle with and without selectors (`?state=quickshop-bundle` and so on).
- Shared header, footer and icons come from `pdp/` (the page is assembled from the PDP's nav and footer).

## Category landing page prototype

`clp/` is the Tiger Shop landing page from the CLP frames in Figma, open at http://localhost:4173/clp/. It is generated from the built `plp/index.html`, so the grid, filters and quick shop stay identical to the PLP; only the hero, category cards and bundle module differ.

- The hero pairs a black heading panel with a 16:9 photo spanning two columns; on mobile they stack.
- The in-page bundle module spans the grid after the second row. On desktop the small + grows into "See What’s Included" on hover, and clicking it reveals the list over the photo (click × to close). On mobile a small white “See What’s Included +” sits on the photo and opens the What’s Included drawer.
- Extra states in the picker: `?state=bundle-hover` and `?state=bundle-open`.

## Homepage prototype

`homepage/` is a styled homepage built from the HP_1 frames in Figma, open at http://localhost:4173/homepage/.

- Fixed hero that the rest of the page slides up over. The pencil banner scrolls away first, then the hero sticks under the nav.
- When the full-width logo slides under the nav, "Est. 1905" rides out and the two-line wordmark rises in letter by letter, tied to scroll. Scrolled, it reads "THE U STORE"; on desktop hover the whole name fills in black.
- Type is Acumin VF (SemiCondensed, width axis 90) and ITC Cheltenham Std, loaded from fonts installed on this Mac. A shared build needs an Adobe Fonts web project.
