import * as model from '../models/item.model.js';

export function listItems(req, res) {
    return res.status(200).json(model.getItems());
}

export function getItem(req, res) {
    const item = model.getItemById(req.itemId);

    if (!item) {
        return res.status(404).json({ message: 'Item not found' });
    }

    return res.status(200).json(item);
}
