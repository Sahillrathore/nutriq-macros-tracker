import { NextResponse } from "next/server";
import { connectDB } from "@/src/lib/mongodb";
import { DailyLog } from "@/src/models/DailyLog";
import { getSession } from "@/src/lib/auth";

export async function GET(req: Request) {
  await connectDB();
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");

  // 7-Day Range Query for the Bar Chart
  if (startDate && endDate) {
    const logs = await DailyLog.find({
      userId: session.userId,
      date: { $gte: startDate, $lte: endDate },
    }).lean();

    return NextResponse.json({ logs });
  }

  // Single-Day Query
  const date = searchParams.get("date") || new Date().toISOString().split("T")[0];
  const log = await DailyLog.findOne({ userId: session.userId, date });
  return NextResponse.json({ entries: log?.entries || [] });
}

export async function POST(req: Request) {
  await connectDB();
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { date, food, quantity, mealType } = await req.json();
  const mult = Number(quantity) || 1;

  const entry = {
    foodId: food._id,
    name: food.name,
    servingUnit: food.servingUnit,
    quantity: mult,
    calories: Math.round(food.calories * mult),
    protein: Number((food.protein * mult).toFixed(1)),
    carbs: Number((food.carbs * mult).toFixed(1)),
    fat: Number((food.fat * mult).toFixed(1)),
    mealType: mealType || "Lunch",
  };

  const log = await DailyLog.findOneAndUpdate(
    { userId: session.userId, date },
    { $push: { entries: entry } },
    { upsert: true, new: true }
  );

  return NextResponse.json({ entries: log.entries });
}

export async function DELETE(req: Request) {
  await connectDB();
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { date, entryId } = await req.json();

  const log = await DailyLog.findOneAndUpdate(
    { userId: session.userId, date },
    { $pull: { entries: { _id: entryId } } },
    { new: true }
  );

  return NextResponse.json({ entries: log?.entries || [] });
}