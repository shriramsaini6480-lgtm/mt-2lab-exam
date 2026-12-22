# MT2-LABEXAM: Online Library Management Application

Full Stack Development: Web Designing Workshop-3, Semester 3 (Set A)  
Technology: Node.js, Express.js, MongoDB

## Project Structure

```text
MT2-LABEXAM/
|-- package.json
|-- .gitignore
|-- README.md
|-- expressApp.js
|-- library.mongodb.js
|-- screenshots/
```

## Setup

```bash
npm install
```

The project uses ES modules (`"type": "module"` in `package.json`).

## Part A: Express.js REST API

Start the server:

```bash
node expressApp.js
```

Expected output:

```text
Express Server running at http://localhost:4000
```

### Endpoints

| Method | URL | Description | Status Codes |
| --- | --- | --- | --- |
| GET | `/` | Welcome page (HTML) | `200` |
| GET | `/about` | Library name and opening hours (HTML) | `200` |
| GET | `/books` | Get all books (JSON) | `200` |
| GET | `/books/:id` | Get a single book by ID (JSON) | `200`, `404` |
| POST | `/books` | Add a new book | `201`, `400`, `409` |
| PUT | `/books/:id` | Update a book without changing its `id` | `200`, `400`, `404` |
| DELETE | `/books/:id` | Delete a book by ID | `200`, `404` |
| Any | Unknown route | Unknown route handler (JSON) | `404` |

Invalid JSON in a request body returns `400`. Any other server error returns `500`.

### Sample POST Request (`POST http://localhost:4000/books`)

```json
{
  "id": 4,
  "title": "Web Basics",
  "author": "S. Gupta",
  "category": "Programming",
  "price": 350,
  "availableCopies": 2
}
```

Expected response (`201`):

```json
{
  "message": "Book added successfully",
  "book": {
    "id": 4,
    "title": "Web Basics",
    "author": "S. Gupta",
    "category": "Programming",
    "price": 350,
    "availableCopies": 2
  }
}
```

## Part B: MongoDB Queries

Ensure MongoDB is running locally, then execute the script using `mongosh`:

```bash
mongosh library.mongodb.js
```

You can also copy and run the queries from `library.mongodb.js` in MongoDB Compass.

Queries included:
- **Setup**: Creates `libraryDB` and inserts 6 initial books.
- **Q5 (New arrival)**: Inserts book `id: 7` (`JavaScript Essentials`) and displays all `Programming` books.
- **Q6 (Budget search)**: Displays only `title` and `price` for books priced from `400` to `650` (inclusive).
- **Q7 (Available course books)**: Lists `Database` and `History` books with `availableCopies >= 1`, sorted by `price` descending.
- **Q8 (Price revision)**: Increments price of all `Programming` books by `50` and adds tag `"bestseller"` to book `id: 1` using `$addToSet`.
- **Q9 (End-of-day stock update)**: Single ordered `bulkWrite()` inserting book `id: 8`, decrementing `availableCopies` of book `3` by `1`, upserting book `20` with `price: 350`, and deleting books with `availableCopies: 0`.

## Screenshots Checklist

Add your screenshots to the `screenshots/` folder before final submission:
1. Running Express server terminal output
2. HTML pages (`/` and `/about`)
3. Postman `GET`, `POST`, `PUT`, and `DELETE` requests
4. One error response (e.g., `404`, `400` invalid JSON, or `409` duplicate ID)
5. Output of each MongoDB query (Setup, Q5–Q9)

## Push to GitHub

Create an empty GitHub repository named `MT2-LABEXAM`, then run:

```bash
git remote add origin https://github.com/<username>/MT2-LABEXAM.git
git push -u origin main
```
