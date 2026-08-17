# Data Model

## Todo

| Field | Type | Rules |
|---|---|---|
| `id` | string | Unique per todo; used by controls for targeted updates/deletion. |
| `text` | string | Trimmed plain text, 1–200 characters. |
| `completed` | boolean | Defaults to `false`; toggles between active and completed. |
| `createdAt` | number | Creation timestamp used for stable display order. |

Todos are stored as an ordered JSON array under `local-todo-web-app.todos`. Missing data means an empty list. Malformed or incompatible data produces a user-facing warning and an empty current-visit list.

## State transitions

- Add: creates an active todo and appends it to the collection.
- Toggle: changes only the selected todo's `completed` value.
- Delete: removes only the selected todo.
- Reload: reads and renders all persisted todos in creation order.
