/** The white line drawn above the lip in every one of the portraits. */
export default function Line({ className = "" }: { className?: string }) {
  return (
    <svg className={`line ${className}`} viewBox="0 0 64 28" fill="none" aria-hidden="true">
      <path pathLength={1} d="M26 2 25 11 3 25M38 2l1 9 22 14M25 11l7 7 7-7" />
    </svg>
  );
}
