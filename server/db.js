const mongoose = require("mongoose");
require("dotenv").config();

mongoose
  .connect(process.env.MONGO_URI, {})
  .then(() => {
    console.log("Mongo db connected");
  })
  .catch((err) => {
    console.log("mongodb connection error: ", err);
  });
