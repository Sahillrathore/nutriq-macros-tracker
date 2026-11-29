import mongoose, { Schema, models } from "mongoose";

const FoodItemSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    servingUnit: { type: String, required: true, default: "100g" }, // e.g. "1 piece (40g)", "100g", "1 bowl (150g)"
    calories: { type: Number, required: true },
    protein: { type: Number, required: true },
    carbs: { type: Number, required: true },
    fat: { type: Number, required: true },
    category: { type: String, default: "General" },
    // If null -> Global default food available to all users
    // If ObjectId -> Private custom food visible ONLY to that user
    userId: { type: Schema.Types.ObjectId, ref: "User", default: null, index: true },
  },
  { timestamps: true }
);

export const FoodItem = models.FoodItem || mongoose.model("FoodItem", FoodItemSchema);