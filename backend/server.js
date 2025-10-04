import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

// Import all route handlers
import authRoutes from "./routes/authRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import portfolioRoutes from "./routes/portfolioRoutes.js";
import aboutRoutes from "./routes/aboutRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import certificationRoutes from "./routes/certificationRoutes.js";

dotenv.config();
await connectDB();

const app = express();

// CORS Configuration for Production
const frontendURL = process.env.FRONTEND_URL || "http://localhost:5173";
app.use(cors({
  origin: frontendURL
}));

app.use(express.json({ limit: '5mb' }));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/portfolio", portfolioRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/certifications", certificationRoutes);

app.get("/", (req, res) => res.send("🚀 Portfolio Backend API is running..."));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));

