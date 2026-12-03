import { NextResponse } from "next/server";
import { connectDB } from "@/src/lib/mongodb";
import { User } from "@/src/models/User";
import { getSession } from "@/src/lib/auth";

export async function GET() {
  try {
    await connectDB();
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const user = await User.findById(session.userId).select("dailyGoals name");
    return NextResponse.json({
      goals: user?.dailyGoals || { calories: 2200, protein: 150, carbs: 220, fat: 70 },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    await connectDB();
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { calories, protein, carbs, fat } = await req.json();

    const updated = await User.findByIdAndUpdate(
      session.userId,
      {
        $set: {
          "dailyGoals.calories": Math.max(500, Number(calories) || 2200),
          "dailyGoals.protein": Math.max(10, Number(protein) || 150),
          "dailyGoals.carbs": Math.max(10, Number(carbs) || 220),
          "dailyGoals.fat": Math.max(10, Number(fat) || 70),
        },
      },
      { new: true }
    ).select("dailyGoals");

    return NextResponse.json({ goals: updated.dailyGoals });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}