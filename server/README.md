# CampusFind

A lightweight campus noticeboard for lost, found and returned items.

## Team

- Adiyat Nurkenuly — server setup, routing and integration
- Mardan Khalilov — item model
- Abubakir Daniyaruly — controllers
- Bekarys Zhassuzakh — middleware and client

## Run locally

Use Node.js 24 LTS (Node.js 20 or later is supported) and npm.

From the repository root:

```sh
cd server
npm ci
npm run dev
```

Open http://localhost:3000 in a browser. Use `npm start` to run without file watching.
The default port is 3000; set the `PORT` environment variable to change it.
Data is stored in memory and resets when the server restarts.

## API

Base path: `/api/items`.

| Method | Path | Request body | Success | Errors |
| --- | --- | --- | --- | --- |
| GET | /api/items?search=&status= | None | 200 | 400, 500 |
| GET | /api/items/:id | None | 200 | 400, 404, 500 |
| POST | /api/items | Item JSON | 201 | 400, 413, 415, 500 |
| PUT | /api/items/:id | Item JSON | 200 | 400, 404, 413, 415, 500 |
| DELETE | /api/items/:id | None | 204 | 400, 404, 500 |
| GET | /api/health | None | 200 | 500 |

POST and PUT require all four fields. The server generates the ID.

```json
{
  "title": "Black headphones",
  "description": "Wireless headphones in a black case.",
  "location": "Library",
  "status": "lost"
}
```

Status must be `lost`, `found` or `returned`. Both list filters are optional.
Search matches title, description and location, case-insensitively.
Item IDs must contain only decimal digits and have a value from 1 to 9007199254740991.
Invalid IDs, fields, filters and malformed JSON return 400 with a JSON `message`.
JSON bodies larger than 100 KiB return 413. An unsupported JSON character set
or content encoding returns 415.
Missing items and routes return 404. Unexpected server errors return 500
without a stack trace.

## Structure

```text
campus-find/
  client/                HTML, CSS and Fetch API
  server/
    src/
      app.js             Builds and exports the Express app
      server.js          Starts the app on the configured port
      routes/            Connects URLs to controllers
      controllers/       Validates requests and sends responses
      models/            Item array and CRUD operations
      middleware/        Logger, ID validation and error handlers
    package.json         Dependencies and scripts
    package-lock.json    Locked dependency versions
    README.md            Run instructions and API documentation
  .gitignore             Excludes node_modules and .env
```

## Example request

On a fresh server:

```sh
curl http://localhost:3000/api/items/1
```

HTTP 200:

```json
{
  "id": 1,
  "title": "Black headphones",
  "description": "Wireless headphones in a black case.",
  "location": "Library",
  "status": "lost"
}
```
