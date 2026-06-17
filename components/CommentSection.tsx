"use client";

import { useEffect, useState } from "react";
import { addComment, getComments, type Comment } from "@/lib/comments";
import { formatDateTime } from "@/lib/format";

/** 상세 페이지 하단 익명 댓글 영역. */
export function CommentSection({ postId }: { postId: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    getComments(postId).then((data) => {
      if (active) setComments(data);
    });
    return () => {
      active = false;
    };
  }, [postId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    setSubmitting(true);
    try {
      const comment = await addComment(postId, content);
      setComments((prev) => [...prev, comment]);
      setContent("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mt-12 border-t border-hairline pt-8">
      <h2 className="text-heading-sm font-semibold text-graphite">
        댓글 {comments.length}
      </h2>

      {/* 작성 폼 (익명) */}
      <form onSubmit={handleSubmit} className="mt-4">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="익명으로 댓글을 남겨 주세요."
          rows={3}
          className="w-full resize-y rounded-md border border-hairline bg-pearl px-3.5 py-2.5 text-body text-graphite outline-none transition-colors placeholder:text-ash focus:border-graphite"
        />
        <div className="mt-2 flex justify-end">
          <button
            type="submit"
            disabled={submitting || !content.trim()}
            className="rounded-md bg-graphite px-4 py-2 text-body font-medium text-pearl transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            {submitting ? "등록 중…" : "댓글 등록"}
          </button>
        </div>
      </form>

      {/* 댓글 목록 */}
      {comments.length === 0 ? (
        <p className="mt-6 text-body text-fog">
          아직 댓글이 없어요. 첫 댓글을 남겨 보세요.
        </p>
      ) : (
        <ul className="mt-6 divide-y divide-hairline">
          {comments.map((c) => (
            <li key={c.id} className="py-4">
              <p className="whitespace-pre-wrap text-body text-graphite">
                {c.content}
              </p>
              <time className="mt-1.5 block text-caption text-smoke">
                {formatDateTime(c.createdAt)}
              </time>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
