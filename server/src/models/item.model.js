const items = [
    { id: 1, title: 'Black headphones', description: 'Wireless headphones in a black case.', location: 'Library', status: 'lost' },
    { id: 2, title: 'Student card', description: 'Found near the entrance.', location: 'Main building', status: 'found' },
    { id: 3, title: 'Blue notebook', description: 'Notebook with math notes.', location: 'Room 204', status: 'returned' }
];

export function getItems() {
    return items;
}

export function getItemById(id) {
    return items.find(item => item.id === id);
}
