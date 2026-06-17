/** Vercel 스타일 삼각형 프리즘 마크 (#171717, 날카로운 모서리). */
export function PrismLogo({
  size = 20,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2.5 22.5 21 1.5 21Z" fill="var(--color-graphite)" />
    </svg>
  );
}
