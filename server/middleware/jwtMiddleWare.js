const jwt = require("jsonwebtoken");

const jwtMiddleWare = (req, res, next) => {
  console.log("Inside jwtMiddleWare");
  try {
    console.log("JWT_SECRET:", process.env.JWT_SECRET);
    const token = req.headers.authorization.slice(7);
    console.log(req.headers.authorization.slice(7));
    const jwtVerify = jwt.verify(token, process.env.JWT_SECRET);
    console.log(jwtVerify);
    req.payload = jwtVerify;
    next();
  } catch (error) {
    console.log(error);
    return res.status(401).json({ message: "Unauthorized" });
  }
};
module.exports = jwtMiddleWare;
