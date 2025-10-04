import mongoose from "mongoose";

const CertificationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  issuer: { type: String, required: true },
  date: { type: String },
  imageUrl: { type: String },
  verifyUrl: { type: String },
}, { timestamps: true });

export default mongoose.model("Certification", CertificationSchema);
