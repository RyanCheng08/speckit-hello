import './style.css';
import { createTodo, readTodos, validateText, writeTodos } from './todo-store.js';

const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const formMessage = document.querySelector('#form-message');
const storageMessage = document.querySelector('#storage-message');
const list = document.querySelector('#todo-list');
const emptyState = document.querySelector('#empty-state');
const count = document.querySelector('#todo-count');

const loaded = readTodos();
let todos = loaded.todos;
if (loaded.error) { storageMessage.textContent = loaded.error; storageMessage.hidden = false; }

function persist() {
  try { writeTodos(todos); storageMessage.hidden = true; }
  catch { storageMessage.textContent = 'Your changes could not be saved in this browser.'; storageMessage.hidden = false; }
}

function render() {
  list.replaceChildren();
  emptyState.hidden = todos.length > 0;
  count.textContent = todos.length ? `${todos.length} ${todos.length === 1 ? 'item' : 'items'}` : '';
  todos.forEach((todo) => {
    const item = document.createElement('li');
    item.className = `todo-item${todo.completed ? ' is-completed' : ''}`;
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox'; checkbox.checked = todo.completed; checkbox.id = `todo-${todo.id}`;
    checkbox.setAttribute('aria-label', `${todo.completed ? 'Mark active' : 'Mark completed'}: ${todo.text}`);
    checkbox.addEventListener('change', () => { todo.completed = checkbox.checked; persist(); render(); });
    const label = document.createElement('label'); label.htmlFor = checkbox.id; label.textContent = todo.text;
    const deleteButton = document.createElement('button');
    deleteButton.type = 'button'; deleteButton.className = 'delete-button'; deleteButton.textContent = 'Delete';
    deleteButton.setAttribute('aria-label', `Delete: ${todo.text}`);
    deleteButton.addEventListener('click', () => { todos = todos.filter((candidate) => candidate.id !== todo.id); persist(); render(); });
    item.append(checkbox, label, deleteButton); list.append(item);
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const result = validateText(input.value);
  formMessage.textContent = result.valid ? '' : result.message;
  if (!result.valid) return;
  todos.push(createTodo(result.text)); persist(); input.value = ''; input.focus(); render();
});

render();
