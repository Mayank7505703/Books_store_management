const express = require("express");
const router = express.Router();
const {
  booksPostController,
  booksGetController,
  getAvailableBooksController,
  getBookByIdController,
  updateBookController,
  deleteBookController,
} = require("../controllers/books");

router.get("/books", booksGetController);
router.post("/books", booksPostController);
router.get("/books/available", getAvailableBooksController);
router.get("/books/:id", getBookByIdController);
router.put("/books/:id", updateBookController);
router.delete("/books/:id", deleteBookController);

module.exports = router;
