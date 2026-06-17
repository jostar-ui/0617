import { NextResponse } from "next/server";
import { dbAddPost, dbGetPosts } from "@/lib/db";

export const dynamic = "force-dynamic";

// 목록 조회 (최신순)
export async function GET() {
  return NextResponse.json(dbGetPosts());
}

// 새 게시글 생성 (익명)
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as {
    team?: string;
    title?: string;
    content?: string;
  } | null;

  if (!body?.team?.trim() || !body?.title?.trim() || !body?.content?.trim()) {
    return NextResponse.json(
      { error: "팀명, 제목, 내용을 모두 입력해 주세요." },
      { status: 400 }
    );
  }

  const post = dbAddPost({
    team: body.team,
    title: body.title,
    content: body.content,
  });
  return NextResponse.json(post, { status: 201 });
}
