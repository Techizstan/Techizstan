import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

export const protect = async (req, res, next) => {
  console.log("\n--- Running Protect Middleware ---");
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      // 1. Get token from header
      token = req.headers.authorization.split(" ")[1];
      console.log("✅ Token found in header.");

      // 2. Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log("✅ Token decoded successfully:", decoded);

      // 3. Get admin from token and attach to request
      req.admin = await Admin.findById(decoded.id).select('-password');

      if (req.admin) {
        console.log("✅ Admin user found in database:", req.admin.email);
        next(); // SUCCESS: Proceed to the controller (e.g., createCertification)
      } else {
        console.error("❌ Error: Admin user with ID from token not found in database.");
        return res.status(401).json({ message: 'Not authorized, admin not found' });
      }

    } catch (error) {
      console.error("❌ Token verification failed:", error.message);
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    console.error("❌ No token found in request headers.");
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};
