"use client";

import { useEffect, useState } from "react";
import { PrismLogo } from "./PrismLogo";
import { goToForm } from "@/lib/dom";

/** 접속 시(방문할 때마다) 뜨는 안내 팝업. */
export function WelcomeModal() {
  const [open, setOpen] = useState(true);

  // Esc 닫기 + 열려 있는 동안 배경 스크롤 잠금
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  const handleApply = () => {
    setOpen(false);
    // 모달이 닫힌 뒤 폼으로 이동
    window.setTimeout(goToForm, 50);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
    >
      {/* 오버레이 */}
      <div
        className="absolute inset-0 bg-graphite/30 backdrop-blur-[2px]"
        onClick={() => setOpen(false)}
      />

      {/* 카드 */}
      <div className="relative w-full max-w-md rounded-md border border-hairline bg-pearl p-8 shadow-[rgba(0,0,0,0.08)_0px_0px_0px_1px,rgba(0,0,0,0.08)_0px_8px_24px_-8px]">
        <div className="relative mb-6 flex h-16 w-16 items-center justify-center">
          <div className="prism-gradient pointer-events-none absolute inset-[-30%] rounded-full" />
          <PrismLogo size={32} className="relative" />
        </div>

        <h2
          id="welcome-title"
          className="text-heading font-semibold text-graphite"
        >
          당신의 부서는 AI가 필요하신가요?
        </h2>
        <p className="mt-3 text-body text-felt-gray">
          편하게 이야기해주세요! 어떤 업무에 AI가 있으면 좋을지, 익명으로 자유롭게
          남겨 주시면 됩니다.
        </p>

        <div className="mt-7 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-md px-4 py-2.5 text-body font-medium text-smoke transition-colors hover:text-graphite"
          >
            닫기
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="rounded-md bg-graphite px-4 py-2.5 text-body font-medium text-pearl transition-opacity hover:opacity-90"
          >
            신청하기
          </button>
        </div>
      </div>
    </div>
  );
}
