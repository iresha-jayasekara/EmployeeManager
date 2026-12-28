# Employee Manager

A CRUD application for managing employees: a server-rendered Next.js front end and an Express API backed by SQLite.

## Run it

You need **Node.js 22.13 or newer**, because the API uses Node's built-in SQLite module. No database server is required.

```bash
npm install
npm run dev
```

Open <http://localhost:3000/employee/list>. This starts the web app on port 3000 and the API on port 4000.

On its first start the API creates `server/data/employees.db` and fills it from `app/data/employees.json`. To go back to the initial data, stop the app, delete the `server/data` folder and start again.

| Command | What it does |
|---|---|
| `npm run dev` | Web app and API, reloading on changes |
| `npm run dev:web` / `npm run dev:api` | Only one of them |
| `npm run build`, then `npm start` | Production build of the web app, served together with the API |
| `npm test` | All unit and integration tests |
| `npm run lint` | ESLint |

### Settings

All are optional environment variables.

| Variable | Default | Used by |
|---|---|---|
| `EMPLOYEE_API_URL` | `http://127.0.0.1:4000` | Web app, to reach the API |
| `EMPLOYEE_API_PORT` | `4000` | API |
| `EMPLOYEE_DB_FILE` | `server/data/employees.db` | API |

## Pages

| URL | Purpose |
|---|---|
| `/employee/list` | Employees as a grid or a table, with search, sort (table headers), edit and delete |
| `/employee/add` | Add an employee |
| `/employee/edit/:id` | Edit an employee |

## How it fits together

```
Browser ── /api/employee ──> Next.js (rewrite) ──> Express API ──> SQLite
                             Next.js (first page render) ──^
```

- **Server-side rendering:** the list and edit pages fetch from the API on the server, so the first HTML already holds the data.
- **Redux** (`store/`) holds the employee list and the current search and sort. Search and sort run in the API, not in the browser.
- **Context API** (`app/context/ViewModeContext.tsx`) holds the grid/table choice.
- **Browser persistence** (`lib/browserStorage.ts`) saves the grid/table choice and the last full employee list in `localStorage`. If the API is down, the saved list is shown with a warning.
- **Validation** (`lib/validateEmployee.ts`) is one set of rules used by both the form and the API.

| Folder | Contents |
|---|---|
| `app/` | Pages, components and context |
| `store/` | Redux store and employee slice |
| `lib/` | Validation, API clients and browser storage |
| `server/` | Express app, database setup and queries |
| `__tests__/` | Tests for the API, validation, store, form and list |
| `docs/API.md` | API reference |

## Validation rules

| Field | Rule |
|---|---|
| First name, last name | Required, letters only, 6 to 10 characters |
| Email | Required, valid address |
| Phone | Required, Sri Lankan number: `+94` or `0` followed by 9 digits |
| Gender | `M` or `F` |

Some of the initial employees have names shorter than 6 letters, such as "Henri". They are loaded as they are, but editing one requires a name that meets the rules.
