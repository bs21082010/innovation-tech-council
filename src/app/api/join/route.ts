import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.name || !body.reason) {
      return NextResponse.json({ error: "Name and reason required" }, { status: 400 });
    }
    const application = await prisma.joinApplication.create({
      data: {
        userType: body.userType || "Teacher",
        name: body.name,
        schoolNumber: body.schoolNumber || null,
        house: body.house || null,
        classField: body.classField || null,
        section: body.section || null,
        reason: body.reason,
      },
    });
    return NextResponse.json({ application }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
