require("dotenv").config(); // must be first
const express = require("express");
const connection = require("./utils/db");
const booksRoute = require("./routes/books");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api", booksRoute);

connection();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
