import * as model from '../models/item.model.js';


const statuses = ['lost', 'found', 'returned'];

export function listItems(req, res) {
    const { search = '', status = '' } = req.query;

    if (typeof search !== 'string' || typeof status !== 'string' ||
        (status !== '' && !statuses.includes(status))) {
        return res.status(400).json({ message: 'Invalid search or status filter' });
    }

    return res.status(200).json(model.getItems(search.trim(), status));
}


export function getItem(req, res) {
    const item = model.getItemById(req.itemId);

    if (!item) {
        return res.status(404).json({ message: 'Item not found' });
    }

    return res.status(200).json(item);
}

function validateItem(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return 'A JSON object is required';
    }

    for (const field of ['title', 'description', 'location', 'status']) {
        if (typeof body[field] !== 'string' || body[field].trim() === '') {
            return `${field} must be a non-empty string`;
        }
    }

    if (!statuses.includes(body.status)) {
        return 'status must be lost, found or returned';
    }

    return null;
}

function itemData(body) {
    return {
        title: body.title.trim(),
        description: body.description.trim(),
        location: body.location.trim(),
        status: body.status
    };
}

export function createItem(req, res) {
    const message = validateItem(req.body);
    if (message) {
        return res.status(400).json({ message });
    }

    const item = model.createItem(itemData(req.body));
    return res.status(201).json(item);
}

export function updateItem(req, res) {
    const message = validateItem(req.body);
    if (message) {
        return res.status(400).json({ message });
    }

    const item = model.updateItem(req.itemId, itemData(req.body));
    if (!item) {
        return res.status(404).json({ message: 'Item not found' });
    }

    return res.status(200).json(item);
}

export function deleteItem(req, res) {
    if (!model.deleteItem(req.itemId)) {
        return res.status(404).json({ message: 'Item not found' });
    }

    return res.status(204).end();
}
