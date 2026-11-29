import { NextResponse } from "next/server";
import { connectDB } from "@/src/lib/mongodb";
import { FoodItem } from "@/src/models/FoodItem";
import { DEFAULT_FOODS } from "@/src/lib/defaultFoods";
import { getSession } from "@/src/lib/auth";

export async function GET() {
  try {
    await connectDB();
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const globalCount = await FoodItem.countDocuments({ userId: null });
    if (globalCount === 0) {
      await FoodItem.insertMany(DEFAULT_FOODS.map((f) => ({ ...f, userId: null })));
    }

    const foods = await FoodItem.find({
      $or: [{ userId: null }, { userId: session.userId }],
    }).sort({ userId: -1, name: 1 });

    return NextResponse.json({ foods });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { name, servingUnit, calories, protein, carbs, fat, category } = await req.json();

    if (!name || calories === undefined || protein === undefined || carbs === undefined || fat === undefined) {
      return NextResponse.json({ error: "All nutritional fields are required" }, { status: 400 });
    }

    const newFood = await FoodItem.create({
      name,
      servingUnit: servingUnit || "100g",
      calories: Number(calories),
      protein: Number(protein),
      carbs: Number(carbs),
      fat: Number(fat),
      category: category || "Custom",
      userId: session.userId,
    });

    return NextResponse.json({ food: newFood }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}