import mongoose from "mongoose";
const ResumeSchema = new mongoose.Schema({
  name: String,
  title: String,
  summary: String,
  email: String,
  education: [{ school: String, degree: String, period: String, desc: String }],
  experience: [{ company: String, role: String, period: String, desc: String }],
  skills: [String],
  pdfUrl: String
}, { timestamps: true });
export default mongoose.model("Resume", ResumeSchema);
