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

    const { membershipId, action } = await req.json();

    if (!membershipId) {
      return NextResponse.json({ message: "Membership ID is required" }, { status: 400 });
    }

    if (action === "CANCEL") {
      await db.membership.update({
        where: { id: membershipId },
        data: { status: "CANCELLED" },
      });
      return NextResponse.json({ message: "Membership cancelled successfully" });
    }

    if (action === "RENEW") {
      const currentMembership = await db.membership.findUnique({
        where: { id: membershipId },
        include: { plan: true },
      });

      if (!currentMembership) {
        return NextResponse.json({ message: "Membership not found" }, { status: 404 });
      }

      // Renew for another month
      const newEndDate = new Date(currentMembership.endDate);
      newEndDate.setMonth(newEndDate.getMonth() + 1);

      await db.membership.update({
        where: { id: membershipId },
        data: { 
          status: "ACTIVE",
          endDate: newEndDate,
        },
      });

      // Log payment
      await db.payment.create({
        data: {
          userId: session.user.id,
          membershipId: currentMembership.id,
          amount: currentMembership.plan.price,
          status: "SUCCESS",
          paymentMethod: "RENEWAL_SIMULATION",
        },
      });

      return NextResponse.json({ message: "Membership renewed successfully" });
    }

    return NextResponse.json({ message: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Membership Management Error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
