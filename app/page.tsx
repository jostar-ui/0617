import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { RequestForm } from "@/components/RequestForm";
import { PostList } from "@/components/PostList";
import { WelcomeModal } from "@/components/WelcomeModal";

export default function Home() {
  return (
    <>
      <WelcomeModal />
      <Nav />
      <main>
        <Hero />
        <RequestForm />
        <PostList />
      </main>
      <footer className="border-t border-hairline">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-8">
          <span className="text-caption text-smoke">부서별 AI 요청 게시판</span>
          <span className="text-caption text-ash">익명 · 사내용 프로토타입</span>
        </div>
      </footer>
    </>
  );
}
