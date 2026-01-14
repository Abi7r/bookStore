const express = require("express");
const adminMiddleWare = require("../middleware/adminMiddleWare");
const router = express.Router();
const userController = require("../controller/userController");
const multerConfig = require("../middleware/multerMiddleware");

router.get("/admin-details", adminMiddleWare, userController.getAdminDetails);
router.put(
  "/update-admin-details",
  adminMiddleWare,
  multerConfig.single("profile"),
  userController.updateAdminDetails
);
router.post("/register", userController.userRegister);
router.post("/login", userController.userLogin);
router.post("/google", userController.googleLogin);
router.get("/get-users", adminMiddleWare, userController.getAllUsers);
module.exports = router;
