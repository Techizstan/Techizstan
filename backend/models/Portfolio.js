import mongoose from "mongoose";
const PortfolioSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  image: { type: String },
  category: { type: String },
  link: { type: String }
}, { timestamps: true });
export default mongoose.model("Portfolio", PortfolioSchema);
