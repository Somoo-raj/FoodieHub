const jwt = require("jsonwebtoken");

// middleware to verify the JWT token sent by the user.
function authMiddleware(req, res, next) {
  // read the Authorization header from the request.
  const authHeader = req.headers.authorization;

  // check whether the token is missing or not in Bearer formate.
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Access denied. No token provided.",
    });
  }

  // extract the actual token after the word Bearer.
  const token = authHeader.split(" ")[1];

  try {
    // verify the token using our secret key from .env
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // attach the verified user's ID to the request.
    req.userId = decoded.userId;

    // allow the request to continue to the next function.
    next();
  } catch (error) {
    // reject the request if the token is invalid or expired.
    return res.status(401).json({
      message: "Invalid or expired token.",
    });
  }
}

// export middleware so server.js can use it.
module.exports = authMiddleware;
