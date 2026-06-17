import { NextResponse } from "next/server";
import { dbGetPost } from "@/lib/db";

export const dynamic = "force-dynamic";

// 게시글 1건 조회
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const post = dbGetPost(id);
  if (!post) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
  return NextResponse.json(post);
}
