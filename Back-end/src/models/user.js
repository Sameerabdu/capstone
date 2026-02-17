
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  userName:{type: String, required: true},
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: {
    type: String,
    enum: ["ADMIN", "UNDERWRITER", "CLAIMS_ADJUSTER", "REINSURANCE_MANAGER"],
    default: "UNDERWRITER",
  },
  status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("User", UserSchema);
