const API = '/api/items';
const form = document.querySelector('#item-form');
const list = document.querySelector('#items');
const message = document.querySelector('#message');
const saveButton = document.querySelector('#save-button');
const cancelButton = document.querySelector('#cancel-button');
let editingId = null;

async function request(path = '', options = {}) {
    const response = await fetch(API + path, options);

    if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Request failed');
    }

    if (response.status === 204) return null;
    return response.json();
}

function notify(text, error = false) {
    message.textContent = text;
    message.className = error ? 'error' : '';
}

function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
}

function render(items) {
    list.replaceChildren();
    document.querySelector('#count').textContent =
        `${items.length} item${items.length === 1 ? '' : 's'}`;

    if (items.length === 0) {
        list.append(element('p', 'No matching items.', 'empty'));
        return;
    }

    for (const item of items) {
        const card = element('article', '', 'item');
        const top = element('div', '', 'item-top');
        top.append(element('h3', item.title), element('span', item.status, 'badge ' + item.status));

        const actions = element('div', '', 'actions');
        const edit = element('button', 'Edit', 'secondary');
        const remove = element('button', 'Delete', 'danger');
        edit.type = remove.type = 'button';
        edit.addEventListener('click', () => startEdit(item.id));
        remove.addEventListener('click', () => deleteItem(item.id));
        actions.append(edit, remove);

        card.append(top, element('p', item.description),
            element('p', 'Location: ' + item.location, 'location'), actions);
        list.append(card);
    }
}

async function loadItems() {
    const params = new URLSearchParams({
        search: document.querySelector('#search').value,
        status: document.querySelector('#filter-status').value
    });

    try {
        render(await request('?' + params));
    } catch (error) {
        notify(error.message, true);
    }
}

async function startEdit(id) {
    try {
        const item = await request('/' + id);

        editingId = id;
        for (const field of ['title', 'description', 'location', 'status']) {
            form.elements[field].value = item[field];
        }
        document.querySelector('#form-heading').textContent = 'Edit item';
        saveButton.textContent = 'Save changes';
        cancelButton.hidden = false;
        form.elements.title.focus();
        form.scrollIntoView({ block: 'nearest' });
        notify('');
    } catch (error) {
        notify(error.message, true);
    }
}

function resetForm() {
    editingId = null;
    form.reset();
    document.querySelector('#form-heading').textContent = 'Post an item';
    saveButton.textContent = 'Publish item';
    cancelButton.hidden = true;
}

form.addEventListener('submit', async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const updating = editingId !== null;
    saveButton.disabled = true;

    try {
        await request(updating ? '/' + editingId : '', {
            method: updating ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        resetForm();
        notify(updating ? 'Item updated.' : 'Item published.');
        await loadItems();
    } catch (error) {
        notify(error.message, true);
    } finally {
        saveButton.disabled = false;
    }
});

async function deleteItem(id) {
    if (!confirm('Delete this item?')) return;

    try {
        await request('/' + id, { method: 'DELETE' });
        if (editingId === id) resetForm();
        notify('Item deleted.');
        await loadItems();
    } catch (error) {
        notify(error.message, true);
    }
}

cancelButton.addEventListener('click', () => {
    resetForm();
    notify('');
});

document.querySelector('#filter-form').addEventListener('submit', event => {
    event.preventDefault();
    notify('');
    loadItems();
});

document.querySelector('#filter-status').addEventListener('change', () => {
    notify('');
    loadItems();
});

loadItems();
