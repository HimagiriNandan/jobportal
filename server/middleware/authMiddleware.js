const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  try {
    // Read token from cookies
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: "Unauthorized: No token in cookies" });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user info to request
    req.user = { id: decoded.id, email: decoded.email };

    next();
  } catch (err) {
    console.error("authMiddleware error:", err);
    return res.status(401).json({ message: "Unauthorized: Invalid or expired token" });
  }
}

module.exports = authMiddleware;
