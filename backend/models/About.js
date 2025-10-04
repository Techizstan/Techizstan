import mongoose from "mongoose";
const AboutSchema = new mongoose.Schema({
  content: { type: String, required: true },
  avatarUrl: { type: String },
  location: { type: String }
}, { timestamps: true });
export default mongoose.model("About", AboutSchema);
