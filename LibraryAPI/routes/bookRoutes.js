const express = require("express");
const router = express.Router();
const { addBook, getBooks, getBook, updateBook, deleteBook } = require("../controllers/bookController");

router.route("/").post(addBook).get(getBooks);
router.route("/:id").get(getBook).put(updateBook).delete(deleteBook);

module.exports = router;
