import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, id, action, data } = body;
    if (!type || !id) return NextResponse.json({ error: "type and id required" }, { status: 400 });

    switch (type) {
      case "idea":
        if (action === "delete") { await prisma.idea.delete({ where: { id } }); return NextResponse.json({ success: true }); }
        if (action === "update") { const r = await prisma.idea.update({ where: { id }, data }); return NextResponse.json({ idea: r }); }
        break;
      case "message":
        if (action === "delete") { await prisma.contactMessage.delete({ where: { id } }); return NextResponse.json({ success: true }); }
        break;
      case "application":
        if (action === "delete") { await prisma.joinApplication.delete({ where: { id } }); return NextResponse.json({ success: true }); }
        if (action === "update") { const r = await prisma.joinApplication.update({ where: { id }, data }); return NextResponse.json({ application: r }); }
        break;
      case "news":
        if (action === "delete") { await prisma.newsArticle.delete({ where: { id } }); return NextResponse.json({ success: true }); }
        if (action === "update") { const r = await prisma.newsArticle.update({ where: { id }, data }); return NextResponse.json({ article: r }); }
        break;
      case "resource":
        if (action === "delete") { await prisma.resource.delete({ where: { id } }); return NextResponse.json({ success: true }); }
        if (action === "update") { const r = await prisma.resource.update({ where: { id }, data }); return NextResponse.json({ resource: r }); }
        break;
      case "member":
        if (action === "delete") { await prisma.teamMember.delete({ where: { id } }); return NextResponse.json({ success: true }); }
        if (action === "update") { const r = await prisma.teamMember.update({ where: { id }, data }); return NextResponse.json({ member: r }); }
        if (action === "create") { const r = await prisma.teamMember.create({ data }); return NextResponse.json({ member: r }, { status: 201 }); }
        break;
      case "project":
        if (action === "delete") { await prisma.project.delete({ where: { id } }); return NextResponse.json({ success: true }); }
        if (action === "update") { const r = await prisma.project.update({ where: { id }, data }); return NextResponse.json({ project: r }); }
        break;
    }
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
}
