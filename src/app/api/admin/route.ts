import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (body.action === "verify-password") {
      const setting = await prisma.adminSetting.findUnique({ where: { id: "admin" } });
      if (!setting) return NextResponse.json({ valid: false });
      const valid = await bcrypt.compare(body.password, setting.password);
      return NextResponse.json({ valid });
    }
    if (body.action === "setup") {
      const existing = await prisma.adminSetting.findUnique({ where: { id: "admin" } });
      if (existing) return NextResponse.json({ error: "Already set up" }, { status: 400 });
      const hash = await bcrypt.hash(body.password, 12);
      await prisma.adminSetting.create({ data: { id: "admin", password: hash } });
      return NextResponse.json({ success: true });
    }
    if (body.action === "change-password") {
      const hash = await bcrypt.hash(body.password, 12);
      await prisma.adminSetting.upsert({ where: { id: "admin" }, update: { password: hash }, create: { id: "admin", password: hash } });
      return NextResponse.json({ success: true });
    }
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
