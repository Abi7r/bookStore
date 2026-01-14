const express = require("express");
const router = express.Router();
const bookController = require("../controller/bookController");
const jwtMiddleWare = require("../middleware/jwtMiddleWare");
const multerMiddleware = require("../middleware/multerMiddleware");
const adminMiddleWare = require("../middleware/adminMiddleWare");
router.post(
  "/addBook",
  jwtMiddleWare,
  multerMiddleware.array("uploadedImages", 3),
  bookController.addBook
);
router.get("/get-books", adminMiddleWare, bookController.getBooks);
router.get("/get-home-books", bookController.getHomeBooks);
router.get("/view-book/:id", jwtMiddleWare, bookController.viewBook);
module.exports = router;
