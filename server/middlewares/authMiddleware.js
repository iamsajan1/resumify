import jwt from "jsonwebtoken";

const protect = async (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ message: "User not authorized, token missing" });
  }

  try {
    // ✅ Verify token correctly
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Attach userId to request
    req.userId = decoded.userId;

    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized: invalid token" });
  }
};

export default protect;
