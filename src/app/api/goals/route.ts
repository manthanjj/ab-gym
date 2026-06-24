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

    const { title, category, targetValue, currentValue, unit, deadline } = await req.json();

    const goal = await db.fitnessGoal.create({
      data: {
        userId: session.user.id,
        title,
        category,
        targetValue: parseFloat(targetValue),
        currentValue: parseFloat(currentValue) || 0,
        unit,
        deadline: deadline ? new Date(deadline) : null,
      },
    });

    return NextResponse.json({ message: "Goal created successfully", goal });
  } catch (error) {
    console.error("Create Goal Error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id, currentValue, completed } = await req.json();

    const updatedGoal = await db.fitnessGoal.update({
      where: { id, userId: session.user.id },
      data: {
        currentValue: currentValue !== undefined ? parseFloat(currentValue) : undefined,
        completed: completed !== undefined ? completed : undefined,
      },
    });

    return NextResponse.json({ message: "Goal updated successfully", goal: updatedGoal });
  } catch (error) {
    console.error("Update Goal Error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await req.json();

    await db.fitnessGoal.delete({
      where: { id, userId: session.user.id },
    });

    return NextResponse.json({ message: "Goal deleted successfully" });
  } catch (error) {
    console.error("Delete Goal Error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
