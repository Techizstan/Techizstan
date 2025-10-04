import express from "express";
import { getResume, upsertResume } from "../controllers/resumeController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();
router.get("/", getResume);
router.post("/", protect, upsertResume);
export default router;
