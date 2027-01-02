// Week 2, Day 4: to-do list with DOM methods and localStorage

const STORAGE_KEY = 'cia-todos';

const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
const statusText = document.querySelector('#todo-status');

const updateStatus = () => {
    const total = list.children.length;
    const done = list.querySelectorAll('.completed').length;
    statusText.textContent = total ? `${done} of ${total} tasks completed` : 'No tasks yet.';
};

// The list on the page is the source of what gets saved
const saveTodos = () => {
    const todos = [...list.children].map((item) => ({
        text: item.querySelector('span').textContent,
        done: item.classList.contains('completed'),
    }));
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
        console.warn('Tasks could not be saved.', error);
    }
};

const addItem = ({ text, done = false }) => {
    const item = document.createElement('li');
    item.classList.toggle('completed', done);

    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = done;

    const span = document.createElement('span');
    span.textContent = text;
    label.appendChild(checkbox);
    label.appendChild(span);

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'delete-button';
    button.textContent = 'Delete';
    button.setAttribute('aria-label', `Delete ${text}`);

    item.appendChild(label);
    item.appendChild(button);
    list.appendChild(item);
};

const loadTodos = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (Array.isArray(saved)) {
            saved.filter((todo) => typeof todo?.text === 'string').forEach(addItem);
        }
    } catch (error) {
        console.warn('Saved tasks could not be read.', error);
    }
};

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    addItem({ text });
    saveTodos();
    updateStatus();
    form.reset();
    input.focus();
});

// Event delegation: one listener on the list for complete
list.addEventListener('change', (event) => {
    if (!event.target.matches('input[type="checkbox"]')) return;
    event.target.closest('li').classList.toggle('completed', event.target.checked);
    saveTodos();
    updateStatus();
});

// and one for delete
list.addEventListener('click', (event) => {
    if (!event.target.matches('.delete-button')) return;
    list.removeChild(event.target.closest('li'));
    saveTodos();
    updateStatus();
});

loadTodos();
updateStatus();
