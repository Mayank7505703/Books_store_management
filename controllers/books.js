const Book = require("../model/books");

const booksPostController = async (req, res) => {
  try {
    const { title, author, price, available } = req.body;
    const newBook = new Book({ title, author, price, available });
    const savedBook = await newBook.save();
    res.status(201).json(savedBook);
  } catch (err) {
    res.status(400).json({ message: "Error in creating book", error: err.message });
  }
};

const booksGetController = async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ message: "Error in fetching books", error: err.message });
  }
};

const getAvailableBooksController = async (req, res) => {
  try {
    const books = await Book.find({ available: true });
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ message: "Error in fetching available books", error: err.message });
  }
};

const getBookByIdController = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json(book);
  } catch (err) {
    res.status(500).json({ message: "Error in fetching book", error: err.message });
  }
};

const updateBookController = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, price, available } = req.body;
    const updatedBook = await Book.findByIdAndUpdate(
      id,
      { title, author, price, available },
      { new: true, runValidators: true }
    );
    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json(updatedBook);
  } catch (err) {
    res.status(400).json({ message: "Error in updating book", error: err.message });
  }
};

const deleteBookController = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedBook = await Book.findByIdAndDelete(id);
    if (!deletedBook) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json({ message: "Book deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error in deleting book", error: err.message });
  }
};

module.exports = {
  booksPostController,
  booksGetController,
  getAvailableBooksController,
  getBookByIdController,
  updateBookController,
  deleteBookController,
};
