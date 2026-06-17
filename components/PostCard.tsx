import Link from "next/link";
import type { Post } from "@/lib/posts";
import { formatDateTime } from "@/lib/format";

/** 게시글 목록 카드 — 전체가 상세 페이지로 가는 링크. */
export function PostCard({
  post,
  commentCount = 0,
}: {
  post: Post;
  commentCount?: number;
}) {
  return (
    <Link
      href={`/posts/${post.id}`}
      className="group flex flex-col rounded-md border border-hairline bg-pearl p-6 transition-colors hover:border-graphite"
    >
      <span className="inline-flex w-fit items-center rounded-full border border-hairline bg-marble-white px-2.5 py-0.5 text-caption font-medium text-felt-gray">
        {post.team}
      </span>

      <h3 className="mt-3 line-clamp-2 text-heading-sm font-semibold text-graphite">
        {post.title}
      </h3>

      <p className="mt-2 line-clamp-2 text-body text-felt-gray">
        {post.content}
      </p>

      <div className="mt-5 flex items-center justify-between pt-1">
        <time className="text-caption text-smoke">
          {formatDateTime(post.createdAt)}
        </time>
        <span className="flex items-center gap-3 text-caption text-smoke">
          <span>댓글 {commentCount}</span>
          <span className="font-medium transition-colors group-hover:text-graphite">
            자세히 →
          </span>
        </span>
      </div>
    </Link>
  );
}
