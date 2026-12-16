const mongoose = require("mongoose");
const Book = require("../models/Book");
const Issue = require("../models/Issue");

// POST /api/issues  -> issue a book
exports.issueBook = async (req, res, next) => {
  try {
    const { studentName, bookId } = req.body;

    if (!studentName || !bookId) {
      return res.status(400).json({ success: false, message: "studentName and bookId are required" });
    }
    if (!mongoose.isValidObjectId(bookId)) {
      return res.status(400).json({ success: false, message: "Invalid bookId" });
    }

    // Atomically take one copy only if at least 1 is available
    const book = await Book.findOneAndUpdate(
      { _id: bookId, copies: { $gte: 1 } },
      { $inc: { copies: -1 } },
      { new: true }
    );

    if (!book) {
      const exists = await Book.exists({ _id: bookId });
      if (!exists) return res.status(404).json({ success: false, message: "Book not found" });
      return res.status(400).json({ success: false, message: "No copies available" });
    }

    try {
      const issue = await Issue.create({ studentName, bookId });
      res.status(201).json({ success: true, data: issue });
    } catch (err) {
      // roll back the copy if the issue record could not be saved
      await Book.findByIdAndUpdate(bookId, { $inc: { copies: 1 } });
      throw err;
    }
  } catch (err) {
    next(err);
  }
};

// GET /api/issues  -> all records with book details
exports.getIssues = async (req, res, next) => {
  try {
    const issues = await Issue.find().populate("bookId");
    res.status(200).json({ success: true, count: issues.length, data: issues });
  } catch (err) {
    next(err);
  }
};

// PUT /api/issues/:id/return  -> return a book
exports.returnBook = async (req, res, next) => {
  try {
    // Only flips Issued -> Returned once, so double returns are rejected
    const issue = await Issue.findOneAndUpdate(
      { _id: req.params.id, status: "Issued" },
      { status: "Returned" },
      { new: true }
    );

    if (!issue) {
      const exists = await Issue.exists({ _id: req.params.id });
      if (!exists) return res.status(404).json({ success: false, message: "Issue record not found" });
      return res.status(400).json({ success: false, message: "Book already returned" });
    }

    await Book.findByIdAndUpdate(issue.bookId, { $inc: { copies: 1 } });
    res.status(200).json({ success: true, data: issue });
  } catch (err) {
    next(err);
  }
};
