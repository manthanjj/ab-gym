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

    const { planId } = await req.json();

    if (!planId) {
      return NextResponse.json({ message: "Plan ID is required" }, { status: 400 });
    }

    // Check if plan exists
    const plan = await db.plan.findUnique({
      where: { id: planId },
    });

    if (!plan) {
      return NextResponse.json({ message: "Plan not found" }, { status: 404 });
    }

    // Create membership
    // In a real app, this would happen after payment confirmation
    // Generate unique card number (e.g., ABG-1234-5678)
    const cardNumber = `ABG-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`;

    const membership = await db.membership.create({
      data: {
        userId: session.user.id,
        planId: plan.id,
        status: "ACTIVE",
        cardNumber,
        startDate: new Date(),
        endDate: new Date(new Date().setMonth(new Date().getMonth() + 1)),
      },
    });

    await db.payment.create({
      data: {
        userId: session.user.id,
        membershipId: membership.id,
        amount: plan.price,
        status: "SUCCESS",
        paymentMethod: "SYSTEM_SIMULATION",
      },
    });

    return NextResponse.json({ message: "Subscription successful", membership });
  } catch (error) {
    console.error("Subscription Error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
