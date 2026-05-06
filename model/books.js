const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Title is required"],
  },
  author: {
    type: String,
    required: [true, "Author is required"],
  },
  price: {
    type: Number,
    required: [true, "Price is required"],
    min: [0.01, "Price must be greater than 0"],
  },
  available: {
    type: Boolean,
    default: true,
  },
});

const Book = mongoose.model("Book", bookSchema);
module.exports = Book;
