import mongoose, { Schema, models } from "mongoose";

const UserSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    dailyGoals: {
      calories: { type: Number, default: 2200 },
      protein: { type: Number, default: 150 },
      carbs: { type: Number, default: 220 },
      fat: { type: Number, default: 70 },
    },
  },
  { timestamps: true }
);

export const User = models.User || mongoose.model("User", UserSchema);