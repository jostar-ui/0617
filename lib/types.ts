// 클라이언트/서버 공용 타입 (런타임 의존성 없음)

export type Post = {
  id: string; // UUID
  team: string; // 팀명
  title: string; // 제목
  content: string; // 내용
  createdAt: string; // ISO 문자열
};

export type NewPost = Pick<Post, "team" | "title" | "content">;

export type Comment = {
  id: string;
  postId: string;
  content: string;
  createdAt: string;
};
