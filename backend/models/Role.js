
import mongoose from "mongoose";
const roleSchema = new mongoose.Schema({
  roleName: String,
  skills: [{ name: String, requiredLevel: Number, weight: Number }]
});
export default mongoose.model("Role", roleSchema);
