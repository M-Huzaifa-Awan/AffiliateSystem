import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { nanoid } from "@/lib/utils";

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, password, referralCode, bundleId } = await request.json();

    if (!name || !email || !password || !bundleId) {
      return NextResponse.json(
        { error: "Name, email, password, and bundle are required" },
        { status: 400 }
      );
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json(
        { error: "An account with this email already exists" },
        { status: 400 }
      );
    }

    // Get bundle
    const bundle = await prisma.bundle.findUnique({ where: { id: bundleId } });
    if (!bundle) {
      return NextResponse.json({ error: "Invalid bundle selected" }, { status: 400 });
    }

    // Validate referral code if provided
    let referrer = null;
    if (referralCode) {
      referrer = await prisma.user.findUnique({ where: { referralCode } });
      if (!referrer) {
        return NextResponse.json({ error: "Invalid referral code" }, { status: 400 });
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userReferralCode = nanoid(8).toUpperCase();

    // Create user
    const user = await prisma.user.create({
      data: {
        name,
        email,
        phone,
        password: hashedPassword,
        referralCode: userReferralCode,
        referredById: referrer?.id || null,
        bundleId: bundle.id,
        totalPoints: bundle.points,
        activePoints: bundle.points,
        isActive: true,
      },
    });

    // Create order
    await prisma.order.create({
      data: {
        userId: user.id,
        bundleId: bundle.id,
        amount: bundle.price,
        points: bundle.points,
        status: "completed",
      },
    });

    return NextResponse.json({
      message: "Registration successful!",
      referralCode: userReferralCode,
    });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
