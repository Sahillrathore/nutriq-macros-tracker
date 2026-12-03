import { NextResponse } from "next/server";
import { connectDB } from "@/src/lib/mongodb";
import { FoodItem } from "@/src/models/FoodItem";
import { DEFAULT_FOODS } from "@/src/lib/defaultFoods";
import { getSession } from "@/src/lib/auth";

export async function GET() {
  try {
    await connectDB();
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    // Seed personal copy of defaults on first visit so user can freely edit/delete any item
    const userFoodCount = await FoodItem.countDocuments({ userId: session.userId });
    if (userFoodCount === 0) {
      await FoodItem.insertMany(
        DEFAULT_FOODS.map((f) => ({
          ...f,
          userId: session.userId,
        }))
      );
    }

    const foods = await FoodItem.find({ userId: session.userId }).sort({
      createdAt: -1,
      name: 1,
    });

    return NextResponse.json({ foods });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();

    // Optional action: Restore default staples
    if (body.action === "reset_defaults") {
      await FoodItem.deleteMany({ userId: session.userId });
      const seeded = await FoodItem.insertMany(
        DEFAULT_FOODS.map((f) => ({ ...f, userId: session.userId }))
      );
      return NextResponse.json({ foods: seeded }, { status: 201 });
    }

    const { name, servingUnit, calories, protein, carbs, fat, category } = body;

    if (!name || calories === undefined || protein === undefined || carbs === undefined || fat === undefined) {
      return NextResponse.json({ error: "All nutritional fields are required" }, { status: 400 });
    }

    const newFood = await FoodItem.create({
      name: name.trim(),
      servingUnit: servingUnit || "1 Piece",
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

export async function PUT(req: Request) {
  try {
    await connectDB();
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { _id, name, servingUnit, calories, protein, carbs, fat } = await req.json();
    if (!_id || !name) {
      return NextResponse.json({ error: "Food ID and name are required" }, { status: 400 });
    }

    const updated = await FoodItem.findOneAndUpdate(
      { _id, userId: session.userId },
      {
        $set: {
          name: name.trim(),
          servingUnit: servingUnit || "1 Piece",
          calories: Number(calories) || 0,
          protein: Number(protein) || 0,
          carbs: Number(carbs) || 0,
          fat: Number(fat) || 0,
        },
      },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json({ error: "Food item not found" }, { status: 404 });
    }

    return NextResponse.json({ food: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    await connectDB();
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { _id } = await req.json();
    if (!_id) return NextResponse.json({ error: "Food ID required" }, { status: 400 });

    await FoodItem.findOneAndDelete({ _id, userId: session.userId });
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}