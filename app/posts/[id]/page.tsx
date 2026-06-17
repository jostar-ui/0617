"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getPost, type Post } from "@/lib/posts";
import { formatDateTime } from "@/lib/format";
import { Nav } from "@/components/Nav";
import { CommentSection } from "@/components/CommentSection";

type LoadState =
  | { status: "loading" }
  | { status: "found"; post: Post }
  | { status: "missing" };

export default function PostDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const [state, setState] = useState<LoadState>({ status: "loading" });

  // localStorage에서 직접 조회 (직접 진입/새로고침 대비)
  useEffect(() => {
    if (!id) return;
    let active = true;
    getPost(id).then((post) => {
      if (!active) return;
      setState(post ? { status: "found", post } : { status: "missing" });
    });
    return () => {
      active = false;
    };
  }, [id]);

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-2xl px-6 py-16">
        <Link
          href="/"
          className="text-body font-medium text-smoke transition-colors hover:text-graphite"
        >
          ← 목록으로
        </Link>

        {state.status === "loading" && (
          <div className="mt-8 space-y-4">
            <div className="h-6 w-24 animate-pulse rounded-full bg-hairline" />
            <div className="h-9 w-3/4 animate-pulse rounded-md bg-hairline" />
            <div className="h-40 w-full animate-pulse rounded-md bg-hairline" />
          </div>
        )}

        {state.status === "missing" && (
          <div className="mt-12 rounded-md border border-dashed border-hairline bg-pearl px-6 py-16 text-center">
            <p className="text-heading-sm font-semibold text-graphite">
              글을 찾을 수 없습니다.
            </p>
            <p className="mt-2 text-body text-felt-gray">
              삭제되었거나 잘못된 주소일 수 있어요.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex rounded-md bg-graphite px-4 py-2.5 text-body font-medium text-pearl transition-opacity hover:opacity-90"
            >
              목록으로 돌아가기
            </Link>
          </div>
        )}

        {state.status === "found" && (
          <article className="mt-8">
            <span className="inline-flex items-center rounded-full border border-hairline bg-pearl px-3 py-1 text-caption font-medium text-felt-gray">
              {state.post.team}
            </span>

            <h1 className="mt-5 text-heading-lg font-medium text-graphite">
              {state.post.title}
            </h1>

            <time className="mt-3 block text-caption text-smoke">
              {formatDateTime(state.post.createdAt)}
            </time>

            <div className="mt-8 border-t border-hairline pt-8">
              <p className="whitespace-pre-wrap text-body leading-[1.8] text-graphite">
                {state.post.content}
              </p>
            </div>

            <CommentSection postId={state.post.id} />
          </article>
        )}
      </main>
    </>
  );
}
