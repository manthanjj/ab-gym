import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { workoutPlanId, duration, calories, notes } = await req.json();

    if (!duration) {
      return NextResponse.json({ message: "Duration is required" }, { status: 400 });
    }

    const workoutLog = await db.workoutLog.create({
      data: {
        userId: session.user.id,
        workoutPlanId: workoutPlanId || null,
        duration: parseInt(duration),
        calories: calories ? parseInt(calories) : null,
        notes: notes || null,
        date: new Date(),
      },
    });

    return NextResponse.json({ message: "Workout logged successfully", workoutLog });
  } catch (error) {
    console.error("Workout Log Error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
