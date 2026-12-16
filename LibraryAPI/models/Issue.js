const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema({
  studentName: { type: String, required: [true, "studentName is required"], trim: true },
  bookId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book",
    required: [true, "bookId is required"],
  },
  status: {
    type: String,
    enum: { values: ["Issued", "Returned"], message: "status must be Issued or Returned" },
    default: "Issued",
  },
  issueDate: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Issue", issueSchema);
