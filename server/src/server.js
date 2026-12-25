import app from './app.js';

const port = process.env.PORT || 3000;

app.listen(port, err => {
    if (err) {
        console.error(`Failed to start CampusFind on port ${port}`, err.message);
        process.exitCode = 1;
        return;
    }

    console.log(`CampusFind is running at http://localhost:${port}`);
});
