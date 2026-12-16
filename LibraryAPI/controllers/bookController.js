const Book = require("../models/Book");

// POST /api/books
exports.addBook = async (req, res, next) => {
  try {
    const { title, author, copies } = req.body;
    const book = await Book.create({ title, author, copies });
    res.status(201).json({ success: true, data: book });
  } catch (err) {
    next(err);
  }
};

// GET /api/books
exports.getBooks = async (req, res, next) => {
  try {
    const books = await Book.find();
    res.status(200).json({ success: true, count: books.length, data: books });
  } catch (err) {
    next(err);
  }
};

// GET /api/books/:id
exports.getBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: "Book not found" });
    res.status(200).json({ success: true, data: book });
  } catch (err) {
    next(err);
  }
};

// PUT /api/books/:id
exports.updateBook = async (req, res, next) => {
  try {
    const { title, author, copies } = req.body;
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, copies },
      { new: true, runValidators: true }
    );
    if (!book) return res.status(404).json({ success: false, message: "Book not found" });
    res.status(200).json({ success: true, data: book });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/books/:id
exports.deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: "Book not found" });
    res.status(200).json({ success: true, message: "Book deleted" });
  } catch (err) {
    next(err);
  }
};
