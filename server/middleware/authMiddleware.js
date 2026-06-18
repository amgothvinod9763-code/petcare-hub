const jwt = require("jsonwebtoken");
const User = require("../models/user");

const protect = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
      );
      const user = await User.findById(decoded.id).select("-password");

      req.user = user;
      next();
    } else {
      res.status(401).json({
        message: "Not authorized",
      });
    }
  }catch (error) {
  console.log("========== ADD PET ERROR ==========");
  console.log(error);
  console.log(error.message);

  res.status(500).json({
    message: error.message,
  });
}
};
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({
      message: "Admin access only",
    });
  }
};
module.exports = {
  protect,
  adminOnly,
};