export function notFound(req, res) {
    return res.status(404).json({ message: 'Route not found' });
}

export function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ message: 'Invalid JSON body' });
    }

    // Express may also report unparseable URLs or oversized bodies as 4xx errors.
    if (Number.isInteger(err.status) && err.status >= 400 && err.status < 500) {
        return res.status(err.status).json({ message: 'Invalid request' });
    }

    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
}
