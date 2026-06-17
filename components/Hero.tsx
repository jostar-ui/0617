"use client";

import { PrismLogo } from "./PrismLogo";
import { goToForm, goToList } from "@/lib/dom";

/** 첫 화면 히어로 — 엔지니어 그리드 + 프리즘 그라데이션(유일한 색상 포인트). */
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-hairline">
      {/* 희미한 40px 엔지니어 그리드 */}
      <div className="engineer-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto flex max-w-[1200px] flex-col items-center px-6 pb-20 pt-20 text-center">
        {/* 프리즘 로고 + conic 그라데이션 */}
        <div className="relative mb-10 flex h-28 w-28 items-center justify-center">
          <div className="prism-gradient pointer-events-none absolute inset-[-40%] rounded-full" />
          <PrismLogo size={52} className="relative" />
        </div>

        <span className="mb-4 inline-flex items-center rounded-full border border-hairline bg-pearl px-3 py-1 text-caption font-medium text-smoke">
          부서별 AI 요청 보드
        </span>

        <h1 className="max-w-3xl text-display font-medium text-graphite">
          당신의 부서엔
          <br />
          어떤 AI가 필요한가요?
        </h1>

        <p className="mt-5 max-w-xl text-heading-sm font-normal text-felt-gray">
          반복되는 업무, 손이 많이 가는 작업 — 익명으로 편하게 적어 주세요.
          좋은 아이디어가 다음 도구가 됩니다.
        </p>

        <div className="mt-9 flex items-center gap-3">
          <button
            type="button"
            onClick={goToForm}
            className="rounded-md bg-graphite px-4 py-2.5 text-body font-medium text-pearl transition-opacity hover:opacity-90"
          >
            신청하기
          </button>
          <button
            type="button"
            onClick={goToList}
            className="rounded-md border border-graphite bg-transparent px-4 py-2.5 text-body font-medium text-graphite transition-colors hover:bg-graphite hover:text-pearl"
          >
            목록 보기
          </button>
        </div>
      </div>
    </section>
  );
}
