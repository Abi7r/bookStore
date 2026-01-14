const express = require("express");
require("dotenv").config();
require("./db"); // Import database connection
const cors = require("cors");
const authRoutes = require("./routes/authRoute");
const bookRoutes = require("./routes/bookRoutes");
// Debug: Print to verify .env is loaded
console.log("🔍 Environment Check:");
console.log("PORT:", process.env.PORT);
console.log("MONGO_URI exists:", !!process.env.MONGO_URI);
console.log(
  "MONGO_URI preview:",
  process.env.MONGO_URI
    ? process.env.MONGO_URI.substring(0, 50) + "..."
    : "Not Found"
);
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use((req, res, next) => {
  console.log(`Request received: ${req.method} ${req.originalUrl}`);
  next();
});
app.use("/api/books", bookRoutes);
app.use("/uploads", express.static("./uploads"));

app.get("/", (req, res, next) => {
  res.json("Book store server started");
});
app.listen(process.env.PORT, () => {
  console.log(`Book store server running on PORT : ${process.env.PORT}`);
});
