"use client";

import { useState } from "react";
import { usePosts } from "@/lib/PostsContext";
import { goToList } from "@/lib/dom";

const inputClass =
  "w-full rounded-md border border-hairline bg-pearl px-3.5 py-2.5 text-body text-graphite outline-none transition-colors placeholder:text-ash focus:border-graphite";
const labelClass = "mb-2 block text-caption font-medium text-felt-gray";

/** 팀명 · 제목 · 내용 입력 폼 (익명). 제출 시 목록에 즉시 반영. */
export function RequestForm() {
  const { createPost } = usePosts();
  const [team, setTeam] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!team.trim() || !title.trim() || !content.trim()) {
      setError("팀명, 제목, 내용을 모두 입력해 주세요.");
      return;
    }
    setSubmitting(true);
    try {
      await createPost({ team, title, content });
      setTeam("");
      setTitle("");
      setContent("");
      setDone(true);
      window.setTimeout(() => setDone(false), 2600);
      window.setTimeout(goToList, 120);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="request" className="scroll-mt-20">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-heading-lg font-medium text-graphite">
            AI 요청 신청하기
          </h2>
          <p className="mt-2 text-body text-felt-gray">
            작성자 정보는 받지 않습니다. 팀명만 남기고 편하게 적어 주세요.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-md border border-hairline bg-pearl p-6 sm:p-8"
          >
            <div className="mb-5">
              <label htmlFor="team" className={labelClass}>
                팀명
              </label>
              <input
                id="team"
                name="team"
                value={team}
                onChange={(e) => setTeam(e.target.value)}
                placeholder="예) 마케팅팀"
                maxLength={40}
                className={inputClass}
              />
            </div>

            <div className="mb-5">
              <label htmlFor="title" className={labelClass}>
                제목
              </label>
              <input
                id="title"
                name="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="어떤 AI가 필요한지 한 줄로 적어 주세요"
                maxLength={80}
                className={inputClass}
              />
            </div>

            <div className="mb-2">
              <label htmlFor="content" className={labelClass}>
                내용
              </label>
              <textarea
                id="content"
                name="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="어떤 업무에서, 어떻게 도움이 되면 좋을지 자유롭게 적어 주세요."
                rows={6}
                className={`${inputClass} resize-y`}
              />
            </div>

            {error && (
              <p className="mt-3 text-caption font-medium text-prism-red">
                {error}
              </p>
            )}
            {done && (
              <p className="mt-3 text-caption font-medium text-vercel-blue">
                신청이 등록되었습니다. 아래 목록에서 확인하세요.
              </p>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="rounded-md bg-graphite px-5 py-2.5 text-body font-medium text-pearl transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {submitting ? "등록 중…" : "제출하기"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
