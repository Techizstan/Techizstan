import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
  title: String,
  excerpt: String,
  content: String,
  tags: [String],
  published: { type: Boolean, default: true },
  coverImageUrl: String
}, { timestamps: true });

export default mongoose.model("Blog", blogSchema);
