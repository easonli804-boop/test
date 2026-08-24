# test-app

A small full-stack task manager used to demonstrate a working Cloud Agent development environment.

- **Client** — Vite + React single-page app (`client/`) served on port `5173`.
- **Server** — Express REST API (`server/`) with an in-memory task store, served on port `3001`.

The two packages are managed together with npm workspaces. The Vite dev server proxies `/api` requests to the Express server.

## Getting started

```bash
npm install        # install all workspace dependencies
npm run dev        # run the API and the client together
```

Then open http://localhost:5173.

## Useful scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Run server + client concurrently |
| `npm run dev:server` | Run only the Express API (port 3001) |
| `npm run dev:client` | Run only the Vite client (port 5173) |
| `npm run build` | Build the client for production |
| `npm test` | Run the server unit tests |

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/tasks` | List tasks |
| `POST` | `/api/tasks` | Create a task (`{ "title": "..." }`) |
| `PATCH` | `/api/tasks/:id` | Update a task (`{ "done": true }`) |
| `DELETE` | `/api/tasks/:id` | Delete a task |
