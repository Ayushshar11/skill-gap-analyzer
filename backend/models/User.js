import mongoose from "mongoose";

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    level: { type: Number, min: 1, max: 5, default: 1 }
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true },
    targetRole: { type: String, default: "" },
    location: { type: String, default: "India" },
    skills: [skillSchema]
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
