/** 신청 폼으로 부드럽게 스크롤하고 첫 입력(팀명)에 포커스한다. (클릭 핸들러에서만 호출) */
export function goToForm(): void {
  const section = document.getElementById("request");
  section?.scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => {
    document.getElementById("team")?.focus({ preventScroll: true });
  }, 450);
}

/** 게시글 목록으로 스크롤한다. */
export function goToList(): void {
  document
    .getElementById("posts")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}
