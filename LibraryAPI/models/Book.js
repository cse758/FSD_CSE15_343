const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "title is required"], trim: true },
    author: { type: String, required: [true, "author is required"], trim: true },
    copies: {
      type: Number,
      required: [true, "copies is required"],
      min: [0, "copies cannot be negative"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
