// ============================================================
// 댓글 데이터 계층 (클라이언트) — API 라우트를 통해 SQLite 접근
//
// posts.ts와 동일하게 함수 시그니처는 이전과 동일하게 유지.
// ============================================================

import type { Comment } from "./types";

export type { Comment } from "./types";

/** 특정 게시글의 댓글 (오래된 순) */
export async function getComments(postId: string): Promise<Comment[]> {
  const res = await fetch(`/api/posts/${postId}/comments`, {
    cache: "no-store",
  });
  if (!res.ok) return [];
  return res.json();
}

/** 게시글별 댓글 수 { [postId]: count } (목록 정렬·표시용) */
export async function getCommentCounts(): Promise<Record<string, number>> {
  const res = await fetch("/api/comments/counts", { cache: "no-store" });
  if (!res.ok) return {};
  return res.json();
}

/** 새 댓글 생성 (익명) */
export async function addComment(
  postId: string,
  content: string
): Promise<Comment> {
  const res = await fetch(`/api/posts/${postId}/comments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
  });
  if (!res.ok) {
    const err = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(err?.error ?? "댓글 등록에 실패했습니다.");
  }
  return res.json();
}
