"use client";

import Link from "next/link";
import { PrismLogo } from "./PrismLogo";
import { goToForm } from "@/lib/dom";

/** 상단 글로벌 네비게이션 — sticky, 하단 hairline 보더. */
export function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b border-hairline bg-marble-white/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <PrismLogo size={16} />
          <span className="text-heading-sm font-semibold text-graphite">
            AI 요청 게시판
          </span>
        </Link>

        <button
          type="button"
          onClick={goToForm}
          className="rounded-md border border-graphite px-4 py-2 text-body font-medium text-graphite transition-colors hover:bg-graphite hover:text-pearl"
        >
          신청하기
        </button>
      </div>
    </header>
  );
}
