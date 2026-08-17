# Local Todo Web Application

A simple, lightweight todo list built with Vite, vanilla HTML, CSS, and JavaScript. Todo data is saved in the browser's `localStorage`; there is no backend or database.

## Run locally

Prerequisite: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Verify

Run the automated storage and validation tests:

```bash
npm test
```

Create a todo, reload the page, mark it completed, reactivate it, and delete it to verify persistence and the core flows. Clearing the browser's site data clears the local list.
