import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updateUserRank } from "@/lib/ranks";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || (session.user as { role: string }).role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const orders = await prisma.order.findMany({
      include: {
        user: { select: { name: true, email: true } },
        bundle: { select: { name: true, price: true, points: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(orders);
  } catch (error) {
    console.error("Admin orders error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || (session.user as { role: string }).role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { orderId, status } = await request.json();

    const order = await prisma.order.update({
      where: { id: orderId },
      data: { status },
    });

    if (status === "completed") {
      await prisma.user.update({
        where: { id: order.userId },
        data: {
          isActive: true,
          activePoints: { increment: order.points },
          totalPoints: { increment: order.points },
        },
      });
      await updateUserRank(order.userId);
    }

    return NextResponse.json({ message: "Order updated" });
  } catch (error) {
    console.error("Order update error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
