import { NextResponse } from "next/server";
import { dbGetCommentCounts } from "@/lib/db";

export const dynamic = "force-dynamic";

// 게시글별 댓글 수 { [postId]: count }
export async function GET() {
  return NextResponse.json(dbGetCommentCounts());
}
