# Quickstart Validation

## Setup

1. Install Node.js 18 or newer.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the URL printed by Vite.

## Automated checks

Run `npm test`. Validation and storage tests should pass.

## Browser scenarios

1. With no stored data, confirm the empty-list message and add form are visible.
2. Add `  Buy milk  ` and confirm the displayed text is `Buy milk`.
3. Submit blank text and text longer than 200 characters; confirm an error appears and no item is added.
4. Add two todos; reload and confirm both remain in creation order.
5. Toggle one item completed and confirm its checkbox, styling, and text label communicate completion without relying on color; reload and confirm it remains completed.
6. Toggle it active again and confirm persistence after reload.
7. Delete one of two items; confirm only that item disappears and remains absent after reload.
8. Delete the final item and confirm the empty state returns.
9. Repeat the core checks at viewport widths 320px, 768px, and 1440px; confirm no horizontal scrolling hides controls.
