# Openlib

Openlib is a small full-stack library app. You can browse your books on a shelf of illustrated covers, add new ones, and delete the ones you no longer need.

## Sneak Peek
| Homepage | Library |
| :---:    | :---:|
| ![Homepage](./assets/homepage.png) | ![Library](/assets/booklib.png) |

## Tech stack

| Part | Technology |
| --- | --- |
| Backend | [NestJS](https://nestjs.com/) with TypeScript |
| Frontend | [React](https://react.dev/) with TypeScript |
| Database | [PostgreSQL](https://www.postgresql.org/) |

## Features

- Browse all books on a bookshelf, shown as coloured covers with title, author and release year
- Add a book with its title, author, ISBN and release date
- Delete a book by its ISBN
- A newly added book drops onto the shelf
- Validation errors and server errors shown in the form

## Project structure

```
openlib/
├── backend/        # NestJS API
└── frontend/       # React app
```

> Adjust the folder names above if your project uses different ones.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- [PostgreSQL](https://www.postgresql.org/download/) running locally
- npm

### 1. Set up the database

Create a database for the project:

```bash
psql -U postgres -c "CREATE DATABASE openlib;"
```

### 2. Run the backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` with your database settings:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=openlib
```

> Use the variable names your backend actually reads.

Start the server:

```bash
npm run start:dev
```

The API runs at `http://localhost:3000`.

### 3. Run the frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the address printed in the terminal (usually `http://localhost:5173`).

## API

Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/books` | List all books |
| `POST` | `/books` | Add a new book |
| `DELETE` | `/books/:isbn` | Delete a book by ISBN |

### Book object

```json
{
  "isbn": "9780141036144",
  "title": "Nineteen Eighty-Four",
  "author": "George Orwell",
  "release_date": "1949-06-08"
}
```

## Frontend routes

| Route | Page |
| --- | --- |
| `/` | Homepage |
| `/books` | Booklist: the shelf and the add/delete form |

## Scripts

### Backend

| Command | Description |
| --- | --- |
| `npm run start:dev` | Start the API in watch mode |
| `npm run build` | Build for production |
| `npm run start:prod` | Run the production build |
| `npm run test` | Run unit tests |

### Frontend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |

## Notes

- The frontend expects the API at `http://localhost:3000`. If you change the backend port, update the fetch URLs in the frontend.
- The backend must allow requests from the frontend's origin (CORS), or the browser will block them.