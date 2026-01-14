const BookModel = require("../models/bookModel");

exports.addBook = async (req, res) => {
  try {
    console.log(req.files);
    console.log("Payload:", req.payload);
    const {
      title,

      noofpages,
      author,
      price,
      dprice,
      discount,
      imageAddress,
      abstract,
      language,
      publisher,
      category,
      isbn,
    } = req.body;
    const userMail = req.payload?.userMail || req.payload?.email;
    if (!userMail) {
      return res.status(401).json({ message: "User not authenticated" });
    }
    let uploadedImg = [];
    req.files.forEach((file) => {
      uploadedImg.push(file.filename);
    });
    console.log(
      title,
      noofpages,
      author,
      price,
      dprice,
      discount,
      uploadedImg,
      abstract,
      language,
      publisher,
      category,
      isbn,
      userMail
    );
    console.log(uploadedImg);
    const exists = await BookModel.findOne({ title, userMail });
    if (exists) {
      return res.status(400).json({ message: "Book already exists" });
    }
    const book = new BookModel({
      title,
      noofpages,
      author,
      price,
      dprice,
      discount,
      imageUrl: uploadedImg,
      abstract,
      imageAddress,
      language,
      publisher,
      category,
      isbn,
      userMail,
    });
    await book.save();
    console.log(book);

    res.status(200).json({ message: "Book added successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to add book" });
  }
};

exports.getBooks = async (req, res) => {
  try {
    const allBooks = await BookModel.find();

    res.status(200).json({ allBooks });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error" + error });
  }
};
exports.getHomeBooks = async (req, res) => {
  try {
    console.log("Inside getHomeBooks Controller");
    const allBooks = await BookModel.find().sort({ createdAt: -1 }).limit(4);
    console.log(allBooks);
    if (!allBooks) {
      return res.status(404).json({ message: "No books found" });
    }
    res.status(200).json({ allBooks });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error" + error });
  }
};
exports.viewBook=async(req,res)=>{
  try {
    const bookId=req.params.id;
    const book =await BookModel.findById(bookId)
    if(!book){
      return res.status(200).json({message:"No book found"})
    }
    res.status(200).json({book})
  } catch (error) {
    console.log(error)
    res.status(500).json({message:"Error"+error})
  }
}