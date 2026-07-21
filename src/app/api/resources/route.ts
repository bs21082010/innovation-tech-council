import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const resources = await prisma.resource.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ resources });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.title || !body.type) {
      return NextResponse.json({ error: "Title and type required" }, { status: 400 });
    }
    const resource = await prisma.resource.create({
      data: { title: body.title, description: body.description, fileUrl: body.fileUrl, type: body.type, category: body.category },
    });
    return NextResponse.json({ resource }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
