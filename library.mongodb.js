// MT2 Lab Examination (Set A) - Part B: MongoDB Queries
// Run in mongosh: mongosh library.mongodb.js
// (Equivalent interactive shell command: use libraryDB)

db = db.getSiblingDB("libraryDB");

// Reset collection so the script can be run cleanly multiple times
db.books.deleteMany({});

// Setup: insert initial books
print("=== Setup: insertMany ===");
printjson(
  db.books.insertMany([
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
    {
      id: 4,
      title: "MongoDB Guide",
      author: "N. Verma",
      category: "Database",
      price: 700,
      availableCopies: 1,
    },
    {
      id: 5,
      title: "Indian History",
      author: "P. Das",
      category: "History",
      price: 300,
      availableCopies: 4,
    },
    {
      id: 6,
      title: "World Atlas",
      author: "M. Ali",
      category: "Reference",
      price: 800,
      availableCopies: 0,
    },
  ])
);

// Q5. New arrival
// Insert id 7 ("JavaScript Essentials" by K. Roy, Programming, price 500, 2 copies)
// Then display all Programming books.
print("\n=== Q5: New arrival ===");
printjson(
  db.books.insertOne({
    id: 7,
    title: "JavaScript Essentials",
    author: "K. Roy",
    category: "Programming",
    price: 500,
    availableCopies: 2,
  })
);
printjson(db.books.find({ category: "Programming" }).toArray());

// Q6. Budget search
// Display only the title and price of books priced from 400 to 650 (inclusive).
print("\n=== Q6: Budget search (price 400 to 650) ===");
printjson(
  db.books
    .find({ price: { $gte: 400, $lte: 650 } }, { _id: 0, title: 1, price: 1 })
    .toArray()
);

// Q7. Available course books
// List Database and History books with at least 1 available copy, sorted by price high to low.
print("\n=== Q7: Available course books ===");
printjson(
  db.books
    .find({
      category: { $in: ["Database", "History"] },
      availableCopies: { $gte: 1 },
    })
    .sort({ price: -1 })
    .toArray()
);

// Q8. Price revision
// Increase price of every Programming book by 50, then add tag "bestseller" to book id 1 without duplicates.
print("\n=== Q8: Price revision ===");
printjson(
  db.books.updateMany({ category: "Programming" }, { $inc: { price: 50 } })
);
printjson(
  db.books.updateOne({ id: 1 }, { $addToSet: { tags: "bestseller" } })
);
printjson(
  db.books.find({ category: "Programming" }).toArray()
);

// Q9. End-of-day stock update (single bulkWrite call, ordered)
// 1. Insert book id 8
// 2. Reduce availableCopies of book 3 by 1
// 3. Set price of book 20 to 350 (upsert: true)
// 4. Delete all books with availableCopies === 0
print("\n=== Q9: End-of-day stock update (bulkWrite) ===");
printjson(
  db.books.bulkWrite(
    [
      {
        insertOne: {
          document: {
            id: 8,
            title: "React Fundamentals",
            author: "T. Mehta",
            category: "Programming",
            price: 520,
            availableCopies: 2,
          },
        },
      },
      {
        updateOne: {
          filter: { id: 3 },
          update: { $inc: { availableCopies: -1 } },
        },
      },
      {
        updateOne: {
          filter: { id: 20 },
          update: { $set: { price: 350 } },
          upsert: true,
        },
      },
      {
        deleteMany: {
          filter: { availableCopies: 0 },
        },
      },
    ],
    { ordered: true }
  )
);

print("\n=== Final books collection ===");
printjson(db.books.find().sort({ id: 1 }).toArray());
