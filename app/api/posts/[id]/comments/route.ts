import { NextResponse } from "next/server";
import { dbAddComment, dbGetComments } from "@/lib/db";

export const dynamic = "force-dynamic";

// 특정 게시글의 댓글 목록 (오래된 순)
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  return NextResponse.json(dbGetComments(id));
}

// 댓글 생성 (익명)
export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = (await req.json().catch(() => null)) as {
    content?: string;
  } | null;

  if (!body?.content?.trim()) {
    return NextResponse.json(
      { error: "내용을 입력해 주세요." },
      { status: 400 }
    );
  }

  const comment = dbAddComment(id, body.content);
  return NextResponse.json(comment, { status: 201 });
}
