import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const contents = await prisma.siteContent.findMany();
  const map: Record<string, string> = {};
  for (const c of contents) map[c.key] = c.value;
  return NextResponse.json({ contents: map });
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const entries = body.entries as Record<string, string>;
    if (!entries) return NextResponse.json({ error: "entries required" }, { status: 400 });
    for (const [key, value] of Object.entries(entries)) {
      await prisma.siteContent.upsert({ where: { key }, update: { value: String(value) }, create: { key, value: String(value) } });
    }
    return NextResponse.json({ success: true });
  } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
}
