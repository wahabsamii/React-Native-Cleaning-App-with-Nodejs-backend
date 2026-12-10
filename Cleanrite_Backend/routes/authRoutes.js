import express from "express";
import User from "../models/user.js"; // Your User Model
import verifyToken from "../middlewares/auth.js";

const router = express.Router();

router.get("/user", verifyToken, async (req, res) => {
  try {
    // req.user contains the decoded user data from the token
    const user = await User.findById(req.user.id).select("-password"); // Exclude password
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ user });
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
