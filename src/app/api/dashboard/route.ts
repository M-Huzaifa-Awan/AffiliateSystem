import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as { id: string }).id;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        bundle: true,
        referrals: {
          include: {
            bundle: true,
            referrals: {
              select: { id: true, name: true, rank: true, activePoints: true, isActive: true },
            },
          },
        },
        referredBy: {
          select: { name: true, email: true, referralCode: true },
        },
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Calculate team stats
    const teamSize = await getTeamSize(userId);
    const teamPoints = await getTeamPoints(userId);

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        referralCode: user.referralCode,
        rank: user.rank,
        totalPoints: user.totalPoints,
        activePoints: user.activePoints,
        isActive: user.isActive,
        bundle: user.bundle,
        referredBy: user.referredBy,
        createdAt: user.createdAt,
      },
      referrals: user.referrals.map((r) => ({
        id: r.id,
        name: r.name,
        rank: r.rank,
        activePoints: r.activePoints,
        isActive: r.isActive,
        bundle: r.bundle,
        referralCount: r.referrals.length,
      })),
      stats: {
        directReferrals: user.referrals.length,
        teamSize,
        teamPoints,
        personalPoints: user.activePoints,
      },
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

async function getTeamSize(userId: string): Promise<number> {
  const directs = await prisma.user.findMany({
    where: { referredById: userId },
    select: { id: true },
  });
  let count = directs.length;
  for (const d of directs) {
    count += await getTeamSize(d.id);
  }
  return count;
}

async function getTeamPoints(userId: string): Promise<number> {
  const directs = await prisma.user.findMany({
    where: { referredById: userId },
    select: { id: true, activePoints: true },
  });
  let total = 0;
  for (const d of directs) {
    total += d.activePoints;
    total += await getTeamPoints(d.id);
  }
  return total;
}
