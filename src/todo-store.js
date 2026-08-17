export const STORAGE_KEY = 'local-todo-web-app.todos';
export const MAX_TODO_LENGTH = 200;

function isTodo(value) {
  return value && typeof value.id === 'string' && typeof value.text === 'string'
    && typeof value.completed === 'boolean' && typeof value.createdAt === 'number';
}

export function readTodos(storage = window.localStorage) {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return { todos: [], error: null };
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.every(isTodo)) throw new Error('Invalid todo data');
    return { todos: [...parsed].sort((a, b) => a.createdAt - b.createdAt), error: null };
  } catch {
    return { todos: [], error: 'Saved todos could not be loaded. You can start a new list for this visit.' };
  }
}

export function writeTodos(todos, storage = window.localStorage) {
  storage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export function validateText(value) {
  const text = value.trim();
  if (!text) return { valid: false, message: 'Enter a todo before adding it.' };
  if (text.length > MAX_TODO_LENGTH) return { valid: false, message: `Todos must be ${MAX_TODO_LENGTH} characters or fewer.` };
  return { valid: true, text };
}

export function createTodo(text, now = Date.now(), id = crypto.randomUUID()) {
  return { id, text, completed: false, createdAt: now };
}
