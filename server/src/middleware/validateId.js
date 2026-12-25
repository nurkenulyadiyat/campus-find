export default function validateId(req, res, next) {
    const rawId = req.params.id;
    const id = /^\d+$/.test(rawId) ? Number(rawId) : NaN;

    if (!Number.isSafeInteger(id) || id <= 0) {
        return res.status(400).json({ message: 'ID must be a positive integer' });
    }

    req.itemId = id;
    next();
}
