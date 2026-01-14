const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads");
  },
  filename: (req, file, cb) => {
    cb(null, `IMG file ${file.originalname}`);
  },
});
const fileFilter = (req, file, cb) => {
  if (
    file.mimetype === "image/jpeg" ||
    file.mimetype === "image/png" ||
    file.mimetype === "image/jpg"
  ) {
    return cb(null, true);
  } else {
    cb(null, false);
    return cb(new Error("only jpg,jpeg and png files are allowed"));
  }
};

const multerConfig = multer({
  storage: storage,
  fileFilter: fileFilter,
});

module.exports = multerConfig;
