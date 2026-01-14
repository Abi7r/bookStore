const Users = require("../models/userModel");
const jsonwebtoken = require("jsonwebtoken");

exports.userRegister = async (req, res) => {
  console.log("Inside Register method");
  try {
    console.log(req.body);
    const { username, email, password } = req.body;
    const user = await Users.findOne({ email });
    if (!user) {
      const newUser = new Users({ username, email, password });
      await newUser.save();
      res.status(201).json({ message: "Registration successful" });
    } else {
      res.status(409).json({ message: "User already exists" });
    }
  } catch (error) {
    console.log("Error in userRegister", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

exports.userLogin = async (req, res) => {
  console.log("Inside Login method");
  try {
    const { email, password } = req.body;
    const user = await Users.findOne({ email });
    if (user) {
      if (user.password == password) {
        const token = jsonwebtoken.sign(
          { userMail: user.email, role: user.role },
          process.env.JWT_SECRET
        );
        console.log(token);
        res.status(200).json({ message: "Login successful", user, token });
      } else {
        res.status(401).json({ message: "Invalid password" });
      }
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    console.log("Error in userLogin", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
exports.googleLogin = async (req, res) => {
  try {
    const { username, email, password, photo } = req.body;
    const existingUser = await Users.findOne({ email });
    if (existingUser) {
      existingUser.profile = photo;
      await existingUser.save();
      const token = jsonwebtoken.sign(
        { userMail: existingUser.email, role: existingUser.role },
        process.env.JWT_SECRET
      );
      console.log(token);
      res.status(200).json({ user: existingUser, token });
    } else {
      const newUser = new Users({
        username,
        email,
        password: password || "google_auth",
        profile: photo,
      });
      await newUser.save();
      const token = jsonwebtoken.sign(
        { userMail: newUser.email, role: newUser.role },
        process.env.JWT_SECRET
      );
      console.log(token);
      res.status(200).json({ user: newUser, token });
    }
  } catch (error) {
    console.log("Error in googleLogin", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    // if (req.payload !== "admin") {
    //   res.status(400).json({ message: "Unauthorized Admin access only" });
    // }
    const allUsers = await Users.find();
    if (!allUsers) {
      res.status(404).json({ message: "No users found" });
    }
    res.status(200).json({ allUsers });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

exports.getAdminDetails = async (req, res) => {
  try {
    const adminDetails = await Users.findOne({ role: "admin" });
    if (!adminDetails) {
      res.status(404).json({ message: "Admin not found" });
    }
    res.status(200).json({ adminDetails });
  } catch (error) {
    console.log("Error in getAdminDetails", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
exports.updateAdminDetails = async (req, res) => {
  try {
    const { username, bio } = req.body;

    const role = req.payload.role;
    if (role !== "admin") {
      return res.status(403).json({ message: "Unauthorized access" });
    }
    // const updatedProfile = req.file ? req.file.filename : profileImage;
    const updatedData = { username, bio };
    if (req.file) {
      updateData.profile = req.file.filename;
    }
    const updatedAdminDetails = await Users.findOneAndUpdate(
      { role: "admin" },
      { updatedData },
      { new: true }
    );

    if (!updatedAdminDetails) {
      return res.status(404).json({ message: "Admin not found" });
    }
    const responseData = updatedAdminDetails.toObject();
    delete responseData.password;
    res.status(200).json({
      message: "Admin details updated successfully",
      adminDetails: responseData,
    });
  } catch (error) {
    console.log("Error in updateAdminDetails", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
