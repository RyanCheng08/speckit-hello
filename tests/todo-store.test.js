import { beforeEach, describe, expect, it } from 'vitest';
import { createTodo, MAX_TODO_LENGTH, readTodos, STORAGE_KEY, validateText, writeTodos } from '../src/todo-store.js';

function storage() {
  const values = new Map();
  return { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
}

describe('todo validation', () => {
  it('trims accepted descriptions', () => expect(validateText('  Buy milk  ')).toEqual({ valid: true, text: 'Buy milk' }));
  it('rejects blank descriptions', () => expect(validateText(' \t ').valid).toBe(false));
  it('rejects descriptions over 200 characters', () => expect(validateText('a'.repeat(MAX_TODO_LENGTH + 1)).valid).toBe(false));
});

describe('todo storage', () => {
  let store;
  beforeEach(() => { store = storage(); });

  it('round-trips todos in creation order', () => {
    const todos = [createTodo('Second', 2, '2'), createTodo('First', 1, '1')];
    writeTodos(todos, store);
    expect(readTodos(store).todos.map((todo) => todo.id)).toEqual(['1', '2']);
    expect(store.getItem(STORAGE_KEY)).toContain('Second');
  });

  it('falls back to an empty list for malformed data', () => {
    store.setItem(STORAGE_KEY, '{bad json');
    expect(readTodos(store).error).toBeTruthy();
    expect(readTodos(store).todos).toEqual([]);
  });
});
