import express from "express";
import { submitContactForm, getContactMessages, deleteContactMessage } from "../controllers/contactController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route to submit the form
router.post("/", submitContactForm);

// Protected routes for admin to manage messages
router.get("/", protect, getContactMessages);
router.delete("/:id", protect, deleteContactMessage);

export default router;

