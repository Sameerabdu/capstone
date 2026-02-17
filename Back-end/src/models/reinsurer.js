import mongoose from "mongoose";

const ReinsurerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  country: String,
  rating: { type: String, enum: ["AAA", "AA", "A", "BBB"] },
  contactEmail: String,
  status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Reinsurer", ReinsurerSchema);
