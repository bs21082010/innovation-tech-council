import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.name || !body.description) {
      return NextResponse.json({ error: "Name and description required" }, { status: 400 });
    }
    const message = await prisma.contactMessage.create({
      data: {
        userType: body.userType || "Teacher",
        name: body.name,
        schoolNumber: body.schoolNumber || null,
        house: body.house || null,
        classField: body.classField || null,
        section: body.section || null,
        description: body.description,
      },
    });
    return NextResponse.json({ message }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
