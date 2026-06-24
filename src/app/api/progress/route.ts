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

    const data = await req.json();

    const progressEntry = await db.progressEntry.create({
      data: {
        userId: session.user.id,
        weight: data.weight ? parseFloat(data.weight) : null,
        height: data.height ? parseFloat(data.height) : null,
        chest: data.chest ? parseFloat(data.chest) : null,
        waist: data.waist ? parseFloat(data.waist) : null,
        hips: data.hips ? parseFloat(data.hips) : null,
        bodyFat: data.bodyFat ? parseFloat(data.bodyFat) : null,
        notes: data.notes || null,
        imageUrl: data.imageUrl || null,
        date: new Date(),
      },
    });

    return NextResponse.json({ message: "Progress logged successfully", progressEntry });
  } catch (error) {
    console.error("Progress Log Error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
