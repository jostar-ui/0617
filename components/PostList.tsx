"use client";

import { useEffect, useMemo, useState } from "react";
import { usePosts } from "@/lib/PostsContext";
import { getCommentCounts } from "@/lib/comments";
import { PostCard } from "./PostCard";

type SortKey = "newest" | "oldest" | "comments";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "newest", label: "최신순" },
  { key: "oldest", label: "오래된순" },
  { key: "comments", label: "댓글순" },
];

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3.5 py-1.5 text-caption font-medium transition-colors ${
        active
          ? "border-graphite bg-graphite text-pearl"
          : "border-hairline bg-pearl text-felt-gray hover:border-graphite"
      }`}
    >
      {children}
    </button>
  );
}

/** 게시글 목록 — 검색 / 팀별 필터 / 정렬 지원. */
export function PostList() {
  const { posts, loading } = usePosts();
  const [query, setQuery] = useState("");
  const [team, setTeam] = useState("전체");
  const [sort, setSort] = useState<SortKey>("newest");
  const [counts, setCounts] = useState<Record<string, number>>({});

  // 댓글 수 로드 (정렬·표시용)
  useEffect(() => {
    getCommentCounts().then(setCounts);
  }, [posts]);

  // 팀 필터 칩 목록 (등록된 팀에서 추출)
  const teams = useMemo(
    () => ["전체", ...Array.from(new Set(posts.map((p) => p.team)))],
    [posts]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = posts.filter((p) => {
      if (team !== "전체" && p.team !== team) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        p.team.toLowerCase().includes(q)
      );
    });
    list = [...list].sort((a, b) => {
      if (sort === "oldest") return a.createdAt.localeCompare(b.createdAt);
      if (sort === "comments")
        return (counts[b.id] ?? 0) - (counts[a.id] ?? 0);
      return b.createdAt.localeCompare(a.createdAt);
    });
    return list;
  }, [posts, query, team, sort, counts]);

  return (
    <section id="posts" className="scroll-mt-20 border-t border-hairline">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="text-heading-lg font-medium text-graphite">
            요청 목록
          </h2>
          <span className="text-caption text-smoke">
            {loading ? "불러오는 중…" : `${visible.length}건`}
          </span>
        </div>

        {/* 검색 */}
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="검색 — 제목 · 내용 · 팀명"
          className="mb-4 w-full rounded-md border border-hairline bg-pearl px-3.5 py-2.5 text-body text-graphite outline-none transition-colors placeholder:text-ash focus:border-graphite"
        />

        {/* 필터 + 정렬 */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {teams.map((t) => (
              <Chip key={t} active={team === t} onClick={() => setTeam(t)}>
                {t}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {SORTS.map((s) => (
              <Chip
                key={s.key}
                active={sort === s.key}
                onClick={() => setSort(s.key)}
              >
                {s.label}
              </Chip>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-44 animate-pulse rounded-md border border-hairline bg-pearl"
              />
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="rounded-md border border-dashed border-hairline bg-pearl px-6 py-16 text-center">
            <p className="text-body font-medium text-graphite">
              아직 등록된 요청이 없어요.
            </p>
            <p className="mt-1 text-body text-felt-gray">
              가장 먼저 우리 팀에 필요한 AI를 신청해 보세요.
            </p>
          </div>
        ) : visible.length === 0 ? (
          <div className="rounded-md border border-dashed border-hairline bg-pearl px-6 py-16 text-center">
            <p className="text-body font-medium text-graphite">
              검색 결과가 없어요.
            </p>
            <p className="mt-1 text-body text-felt-gray">
              다른 키워드나 팀으로 다시 찾아보세요.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                commentCount={counts[post.id] ?? 0}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
