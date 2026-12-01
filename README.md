# School Directory

A MERN project for adding, viewing, editing, and deleting student and teacher records. React handles the form and directory. Express serves the website and REST API, and the official MongoDB driver stores records. The project uses plain CSS and requires no frontend build step.

## Run locally

1. Install Node.js 22 or newer and start MongoDB locally, or use an existing MongoDB connection string.
2. In this directory, run `npm install`.
3. For a custom connection, copy `.env.example` to `.env` and set `MONGODB_URI`. With the default local MongoDB address, this step is optional.
4. Run `npm start` and open [School Directory](http://127.0.0.1:3000).

The server listens on the local machine and the app does not require accounts.

## Project structure

- `frontend/` contains the React app, form, list, HTML, and CSS.
- `backend/server.js` starts Express and serves the frontend.
- `backend/models/` handles MongoDB records and the unique email index.
- `backend/controllers/` calls the model and sends HTTP responses.
- `backend/routes/` connects REST endpoints to controllers and validates requests.
- `backend/config/` configures the MongoDB connection.
- `backend/middleware/` handles API errors.
- `shared/validation.js` contains rules used by both the frontend and the backend.

Run npm commands from the project root. Express serves the React frontend and API on the same port.

## REST API

| Method | Path | Result |
| --- | --- | --- |
| GET | `/api/people` | List records, newest first |
| GET | `/api/people/:id` | Read one record |
| POST | `/api/people` | Create a record |
| PUT | `/api/people/:id` | Replace a record's editable fields |
| DELETE | `/api/people/:id` | Delete a record |

Send write requests as `application/json`.

```json
{
  "role": "student",
  "fullName": "Asha Rao",
  "email": "asha@example.com",
  "phone": "+91 98765 43210",
  "group": "Class 10"
}
```

Use `student` or `teacher` for `role`. The `group` field holds the student's class or the teacher's department. Phone is optional. Emails are trimmed, normalized to lowercase, and unique. The browser and API share field validation. API errors include 400 for invalid inputs, 404 for missing records, and 409 for duplicate emails.

