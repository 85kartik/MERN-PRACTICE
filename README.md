# School Directory

A MERN project for adding, viewing, editing, and deleting student and teacher records. React handles the form and directory. Express serves the website and REST API, and the official MongoDB driver stores records. The project uses plain CSS and requires no frontend build step.

## Run locally

1. Install Node.js 22 or newer and start MongoDB locally, or use an existing MongoDB connection string.
2. In this directory, run `npm install`.
3. For a custom connection, copy `.env.example` to `.env` and set `MONGODB_URI`. With the default local MongoDB address, this step is optional.
4. Run `npm start` and open [School Directory](http://127.0.0.1:3000).

The server listens on the local machine and the app does not require accounts.

## MVC folder structure

- `models/person.js` handles MongoDB queries and the unique email index.
- `views/` contains the React app, form, list, HTML, and CSS.
- `controllers/people-controller.js` calls the model and returns HTTP responses.
- `routes/people-routes.js` connects API endpoints to controllers and checks requests.
- `shared/validation.js` checks the same fields in the React form and Express API.
- `config/database.js` creates the MongoDB client and selects the collection.
- `middleware/error-handler.js` returns API errors.
- `server.js` connects these parts and starts Express.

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

