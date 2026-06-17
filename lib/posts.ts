// ============================================================
// 게시글 데이터 계층 (클라이언트) — API 라우트를 통해 SQLite 접근
//
// 함수 시그니처는 이전(localStorage 버전)과 동일하게 유지되어
// 컴포넌트 코드는 바뀌지 않는다. 실제 저장은 서버의 SQLite(lib/db.ts).
// ============================================================

import type { NewPost, Post } from "./types";

// 기존 `import { type Post } from "@/lib/posts"` 호환을 위한 재노출
export type { Post, NewPost } from "./types";

/** 최신순 전체 게시글 */
export async function getPosts(): Promise<Post[]> {
  const res = await fetch("/api/posts", { cache: "no-store" });
  if (!res.ok) return [];
  return res.json();
}

/** id로 1건 조회 (없으면 null) */
export async function getPost(id: string): Promise<Post | null> {
  const res = await fetch(`/api/posts/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

/** 새 게시글 생성 */
export async function addPost(input: NewPost): Promise<Post> {
  const res = await fetch("/api/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    const err = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(err?.error ?? "등록에 실패했습니다.");
  }
  return res.json();
}
