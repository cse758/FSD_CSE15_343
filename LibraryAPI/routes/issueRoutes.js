const express = require("express");
const router = express.Router();
const { issueBook, getIssues, returnBook } = require("../controllers/issueController");

router.route("/").post(issueBook).get(getIssues);
router.put("/:id/return", returnBook);

module.exports = router;
