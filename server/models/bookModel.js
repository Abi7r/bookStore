//import mongoose
const mongoose = require("mongoose");

//Create schema and model
const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: false,
    },
    noofpages: {
      type: Number,
      required: false,
    },
    imageUrl: {
      type: [String],
      required: false,
    },
    price: {
      type: Number,
      required: false,
    },
    dprice: {
      type: Number,
      required: false,
    },
    abstract: {
      type: String,
      required: false,
    },
    publisher: {
      type: String,
      required: false,
    },
    language: {
      type: String,
      required: false,
    },
    isbn: {
      type: String,
      required: false,
    },
    category: {
      type: String,
      required: false,
    },
    imageAddress: {
      type: String,
      required: false,
    },
    status: {
      type: String,
      default: "pending",
    },
    userMail: {
      type: String,
      required: false,
    },
    brought: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("books", bookSchema);
