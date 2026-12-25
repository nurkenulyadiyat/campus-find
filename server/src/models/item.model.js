const items = [
    { id: 1, title: 'Black headphones', description: 'Wireless headphones in a black case.', location: 'Library', status: 'lost' },
    { id: 2, title: 'Student card', description: 'Found near the entrance.', location: 'Main building', status: 'found' },
    { id: 3, title: 'Blue notebook', description: 'Notebook with math notes.', location: 'Room 204', status: 'returned' }
];

let nextId = 4;

export function getItems(search = '', status = '') {
    const query = search.toLowerCase();

    return items.filter(item => {
        const text = `${item.title} ${item.description} ${item.location}`.toLowerCase();
        return text.includes(query) && (!status || item.status === status);
    });
}

export function getItemById(id) {
    return items.find(item => item.id === id);
}

export function createItem(data) {
    const item = { id: nextId++, ...data };
    items.push(item);
    return item;
}

export function updateItem(id, data) {
    const item = getItemById(id);
    if (!item) return null;

    Object.assign(item, data);
    return item;
}

export function deleteItem(id) {
    const index = items.findIndex(item => item.id === id);
    if (index === -1) return false;

    items.splice(index, 1);
    return true;
}
