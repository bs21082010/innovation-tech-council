import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const ideas = await prisma.idea.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ ideas });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.name || !body.title || !body.category || !body.description) {
      return NextResponse.json({ error: "All fields required" }, { status: 400 });
    }
    const idea = await prisma.idea.create({
      data: { name: body.name, title: body.title, category: body.category, description: body.description },
    });
    return NextResponse.json({ idea }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.id) return NextResponse.json({ error: "ID required" }, { status: 400 });
    if (body.action === "vote") {
      const idea = await prisma.idea.update({ where: { id: body.id }, data: { votes: { increment: 1 } } });
      return NextResponse.json({ idea });
    }
    const idea = await prisma.idea.update({ where: { id: body.id }, data: body.data || {} });
    return NextResponse.json({ idea });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });
  await prisma.idea.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
