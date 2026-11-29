import mongoose, { Schema, models } from "mongoose";

const LoggedEntrySchema = new Schema({
  foodId: { type: Schema.Types.ObjectId, ref: "FoodItem" },
  name: { type: String, required: true },
  servingUnit: { type: String, required: true },
  quantity: { type: Number, required: true, default: 1 },
  calories: { type: Number, required: true },
  protein: { type: Number, required: true },
  carbs: { type: Number, required: true },
  fat: { type: Number, required: true },
  mealType: { type: String, enum: ["Breakfast", "Lunch", "Dinner", "Snack"], default: "Snack" },
  loggedAt: { type: Date, default: Date.now },
});

const DailyLogSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    date: { type: String, required: true, index: true }, // Format: "YYYY-MM-DD"
    entries: [LoggedEntrySchema],
  },
  { timestamps: true }
);

DailyLogSchema.index({ userId: 1, date: 1 }, { unique: true });

export const DailyLog = models.DailyLog || mongoose.model("DailyLog", DailyLogSchema);