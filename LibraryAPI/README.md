# Library Management API

REST API for a small library: manage books, issue a book to a student, and return it.
Stack: Node.js, Express.js, MongoDB, Mongoose.

## Setup
```bash
npm install
cp .env.example .env      # set MONGO_URI if needed
npm start                 # http://localhost:5000
```

## Endpoints
| Method | Endpoint | Task |
|---|---|---|
| POST | /api/books | Add a book `{title, author, copies}` |
| GET | /api/books | Get all books |
| GET | /api/books/:id | Get one book |
| PUT | /api/books/:id | Update a book |
| DELETE | /api/books/:id | Delete a book |
| POST | /api/issues | Issue a book `{studentName, bookId}` |
| GET | /api/issues | All issue records (with book details) |
| PUT | /api/issues/:id/return | Return a book |

## Rules implemented
- A book can be issued only if it exists (404 otherwise) and has at least 1 copy (400 otherwise).
- Issuing reduces copies by 1; returning increases it by 1 and sets status to `Returned`.
- Returning an already-returned record gives 400.
- Status codes used: 200, 201, 400, 404, 500.

## Testing
Import `LibraryAPI.postman_collection.json` into Postman. Run "Add book" first; its `_id` is saved
automatically to the `bookId` variable, and "Issue book" saves `issueId` for the return request.
