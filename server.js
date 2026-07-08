const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const DATA_FILE = path.join(__dirname, "data.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function readBooks() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
}

function writeBooks(books) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(books, null, 2));
}

app.get("/api/books", (req, res) => {
  const { status } = req.query;
  let books = readBooks();
  if (status) {
    books = books.filter((b) => b.status === status);
  }
  res.json({ ok: true, data: books });
});

app.post("/api/books", (req, res) => {
  const { title, author, status } = req.body;
  const books = readBooks();
  const nextId = books.reduce((max, b) => Math.max(max, b.id), 0) + 1;
  const book = { id: nextId, title, author, status: status || "想读", favorite: false };
  books.push(book);
  writeBooks(books);
  res.json({ ok: true, data: book });
});

// 切换收藏状态
app.patch("/api/books/:id/favorite", (req, res) => {
  const books = readBooks();
  const book = books.find((b) => b.id === req.params.id);
  if (!book) {
    return res.status(404).json({ ok: false, error: "book not found" });
  }
  book.favorite = !book.favorite;
  writeBooks(books);
  res.json({ ok: true, data: book });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`reading-list running at http://localhost:${PORT}`);
});
