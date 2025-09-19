import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // plain in Compass now, but should be hashed
  createdAt: { type: Date, default: Date.now },
  confirmationcode: { type: Number },
});

export default mongoose.model("User", userSchema);
