import express from "express";

const app = express();
const PORT = 4000;

app.use(express.json());

const books = [
  {
    id: 1,
    title: "Node.js Basics",
    author: "A. Sharma",
    category: "Programming",
    price: 450,
    availableCopies: 3,
  },
  {
    id: 2,
    title: "Express in Action",
    author: "R. Khan",
    category: "Programming",
    price: 600,
    availableCopies: 0,
  },
  {
    id: 3,
    title: "Database Design",
    author: "S. Iyer",
    category: "Database",
    price: 550,
    availableCopies: 5,
  },
];

// Q1. HTML responses
app.get("/", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Online Library Management</title>
      </head>
      <body>
        <h1>Welcome to the Online Library Management System</h1>
        <p>Manage college library books using the REST API at <code>/books</code>.</p>
        <p><a href="/about">About Our Library</a></p>
      </body>
    </html>
  `);
});

app.get("/about", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>About - Central College Library</title>
      </head>
      <body>
        <h1>Central College Library</h1>
        <h2>Opening Hours</h2>
        <ul>
          <li>Monday - Friday: 9:00 AM - 6:00 PM</li>
          <li>Saturday: 9:00 AM - 2:00 PM</li>
          <li>Sunday: Closed</li>
        </ul>
        <p><a href="/">Back to Home</a></p>
      </body>
    </html>
  `);
});

// Q2. JSON responses
app.get("/books", (req, res) => {
  res.status(200).json(books);
});

app.get("/books/:id", (req, res) => {
  const bookId = Number(req.params.id);
  const book = books.find((item) => item.id === bookId);

  if (!book) {
    return res.status(404).json({ message: `Book with id ${req.params.id} not found` });
  }

  return res.status(200).json(book);
});

// Q3. Add, update and delete books
app.post("/books", (req, res) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({ message: "Request body must be a valid JSON object" });
  }

  const { id, title, author, category, price, availableCopies } = req.body;

  if (
    id === undefined ||
    id === null ||
    title === undefined ||
    title === null ||
    author === undefined ||
    author === null ||
    category === undefined ||
    category === null ||
    price === undefined ||
    price === null ||
    availableCopies === undefined ||
    availableCopies === null
  ) {
    return res.status(400).json({
      message: "All fields (id, title, author, category, price, availableCopies) are required",
    });
  }

  if (typeof id !== "number" || !Number.isFinite(id)) {
    return res.status(400).json({ message: "id must be a valid number" });
  }

  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof author !== "string" ||
    !author.trim() ||
    typeof category !== "string" ||
    !category.trim()
  ) {
    return res.status(400).json({
      message: "title, author, and category must be non-empty strings",
    });
  }

  if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
    return res.status(400).json({ message: "price must be a positive number" });
  }

  if (
    typeof availableCopies !== "number" ||
    !Number.isInteger(availableCopies) ||
    availableCopies < 0
  ) {
    return res.status(400).json({
      message: "availableCopies must be a non-negative integer",
    });
  }

  if (books.some((item) => item.id === id)) {
    return res.status(409).json({ message: `Book with id ${id} already exists` });
  }

  const newBook = {
    id,
    title: title.trim(),
    author: author.trim(),
    category: category.trim(),
    price,
    availableCopies,
  };

  books.push(newBook);

  return res.status(201).json({
    message: "Book added successfully",
    book: newBook,
  });
});

app.put("/books/:id", (req, res) => {
  const bookId = Number(req.params.id);
  const bookIndex = books.findIndex((item) => item.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({ message: `Book with id ${req.params.id} not found` });
  }

  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({ message: "Request body must be a valid JSON object" });
  }

  const { title, author, category, price, availableCopies } = req.body;
  const existingBook = books[bookIndex];

  if (title !== undefined && (typeof title !== "string" || !title.trim())) {
    return res.status(400).json({ message: "title must be a non-empty string" });
  }
  if (author !== undefined && (typeof author !== "string" || !author.trim())) {
    return res.status(400).json({ message: "author must be a non-empty string" });
  }
  if (category !== undefined && (typeof category !== "string" || !category.trim())) {
    return res.status(400).json({ message: "category must be a non-empty string" });
  }
  if (
    price !== undefined &&
    (typeof price !== "number" || !Number.isFinite(price) || price <= 0)
  ) {
    return res.status(400).json({ message: "price must be a positive number" });
  }
  if (
    availableCopies !== undefined &&
    (typeof availableCopies !== "number" ||
      !Number.isInteger(availableCopies) ||
      availableCopies < 0)
  ) {
    return res.status(400).json({
      message: "availableCopies must be a non-negative integer",
    });
  }

  // Update book details without changing the id
  const updatedBook = {
    id: existingBook.id,
    title: title !== undefined ? title.trim() : existingBook.title,
    author: author !== undefined ? author.trim() : existingBook.author,
    category: category !== undefined ? category.trim() : existingBook.category,
    price: price !== undefined ? price : existingBook.price,
    availableCopies:
      availableCopies !== undefined ? availableCopies : existingBook.availableCopies,
  };

  books[bookIndex] = updatedBook;

  return res.status(200).json({
    message: "Book updated successfully",
    book: updatedBook,
  });
});

app.delete("/books/:id", (req, res) => {
  const bookId = Number(req.params.id);
  const bookIndex = books.findIndex((item) => item.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({ message: `Book with id ${req.params.id} not found` });
  }

  const [deletedBook] = books.splice(bookIndex, 1);

  return res.status(200).json({
    message: "Book deleted successfully",
    book: deletedBook,
  });
});

// Q4. Unknown route handler (404)
app.use((req, res) => {
  res.status(404).json({
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

// Q4. Error-handling middleware (400 for invalid JSON, 500 for other errors)
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      message: "Invalid JSON in request body",
    });
  }

  console.error("Server error:", err);
  return res.status(500).json({
    message: "Internal server error",
  });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
