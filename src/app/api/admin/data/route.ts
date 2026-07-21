import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const [ideas, messages, applications, articles, resources, members, projects, contents] = await Promise.all([
    prisma.idea.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.joinApplication.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.newsArticle.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.resource.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.teamMember.findMany({ orderBy: { order: "asc" } }),
    prisma.project.findMany({ orderBy: { order: "asc" } }),
    prisma.siteContent.findMany(),
  ]);
  const contentMap: Record<string, string> = {};
  for (const c of contents) contentMap[c.key] = c.value;
  return NextResponse.json({ ideas, messages, applications, articles, resources, members, projects, contents: contentMap });
}
