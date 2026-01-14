const jwt = require("jsonwebtoken");

const adminMiddleWare = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ message: "Authorization header missing" });
    }

    const token = authHeader.slice(7);
    const jwtVerify = jwt.verify(token, process.env.JWT_SECRET);

    if (jwtVerify.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }

    req.payload = jwtVerify;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

module.exports = adminMiddleWare;
