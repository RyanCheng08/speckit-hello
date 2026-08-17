# UI Contract

The application exposes a browser UI with:

- A labeled text input and `Add todo` submit button.
- A live validation message for rejected descriptions.
- An all-todos list showing every item in creation order.
- A checkbox per item to toggle active/completed state.
- A clearly labeled `Delete` button per item.
- An empty-list message when no items exist.
- A non-technical warning when saved data cannot be loaded or changes cannot be saved.

The persistence contract is a JSON array stored under `local-todo-web-app.todos`. Each element has `id`, `text`, `completed`, and `createdAt` fields as described in [data-model.md](../data-model.md).
