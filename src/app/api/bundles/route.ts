import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const bundles = await prisma.bundle.findMany({
      orderBy: { price: "asc" },
    });
    return NextResponse.json(bundles);
  } catch (error) {
    console.error("Bundles error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
