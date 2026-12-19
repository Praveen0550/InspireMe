# Motivational Quotes Generator

A beginner-friendly full-stack web application that shows motivational quotes at the click of a button. The React frontend calls a local Express API, which fetches a random quote and its author from ZenQuotes.

## Features

- Request a motivational quote using a button.
- Display the quote and its author without reloading the page.
- Request another quote on each click.
- Show a loading state while the request is in progress.
- Display a friendly message when a request fails.
- Responsive quote card with a blue button and a soft background.

## Tech stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| Frontend | React, JavaScript, CSS | Button, display, styling, and state |
| Frontend tooling | Vite | Local development server |
| Backend | Node.js, Express | Own `/message` API endpoint |
| Cross-origin access | CORS middleware | Allows local React app to call the backend |
| External service | [ZenQuotes](https://zenquotes.io/) | Random quotes |

No database is needed for the current version.

## Project structure

```text
Mener_stack/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── package.json
│   └── index.html
└── README.md
```

`node_modules/` directories are created during dependency installation and should not be committed to Git.

## Prerequisites

- Node.js and npm installed (developed locally with Node.js `v22.18.0` and npm `10.9.3`).
- Internet access for the external quotes API.
- Two terminals to run frontend and backend separately.

## Run locally

Open the **Mener_stack** project folder in VS Code.

### 1. Start the backend

In **Terminal 1** (PowerShell):

```powershell
cd backend
npm install
node server.js
```

Expected console message:

```text
Backend running on port 5000
```

The backend API is available at <http://localhost:5000/message>.

### 2. Start the frontend

Open **Terminal 2** in the **Mener_stack** root folder:

```powershell
cd frontend
npm install
npm run dev
```

Open the **Local** URL printed by Vite, usually <http://localhost:5173/>.

> If your terminal is already inside `backend` or `frontend`, do not repeat the `cd` command for that folder. Keep both development servers running while using the app.

## How it works

1. The user clicks **Get Motivational Quote**.
2. React calls `GET http://localhost:5000/message` using `fetch()`.
3. The Express backend calls `https://zenquotes.io/api/random`.
4. ZenQuotes returns a JSON array containing a quote (`q`) and author (`a`).
5. Express returns a simpler JSON object with `quote` and `author` fields.
6. React reads the JSON and displays those two fields.
7. Clicking again repeats the API request.

### Local API response

**Endpoint:** `GET /message`

**Successful response shape** (illustrative placeholders, not an actual retrieved quote):

```json
{
  "quote": "Example motivational quote",
  "author": "Example Author"
}
```

**Error response:** HTTP `500`

```json
{
  "error": "Unable to fetch motivational quote"
}
```

The browser may show the raw JSON when you visit the backend URL directly. For the styled quote display, use the frontend URL.

## Troubleshooting

- **`node` or `npm` is not recognized:** Install Node.js and reopen VS Code. Check `node -v` and `npm.cmd -v` in PowerShell.
- **`useState is not defined` in `server.js`:** React hooks belong in `frontend/src/App.jsx`, not the Express backend.
- **Quote does not load:** Check that the backend is running on port `5000`, the frontend is running, and the computer has internet access. Inspect the backend terminal for errors.
- **Raw JSON appears:** You're probably viewing the backend endpoint at port `5000`. Open the React app at Vite's local URL instead.
- **A repeat quote appears:** The external API selects quotes randomly, so duplicates are possible.
- **External API limits:** Free ZenQuotes requests are rate-limited; avoid rapid repeated requests.

## Attribution

Quotes are provided by [ZenQuotes](https://zenquotes.io/). Its free, no-key API requires attribution. Keep a visible ZenQuotes credit in the app when using that tier, and review the provider's [documentation](https://docs.zenquotes.io/zenquotes-documentation/) before publishing.

## Future improvements

- Add a **Copy Quote** button.
- Let users save favorite quotes.
- Add quote categories or a history view.
- Add tests and deployment configuration.

## Project status

A local learning project demonstrating React-to-Express API communication and integration with an external quotes service.
