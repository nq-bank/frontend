/** Знак NQ Банка: монограмма N+Q с общей стенкой. Красится currentColor. */
export default function Logo({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 256 256"
      className={className}
      style={{ width: "2.25rem", height: "2.25rem", ...style }}
      role="img"
      aria-label="NQ Банк"
    >
      <path
        fill="currentColor"
        d="M16 50 A12 12 0 0 1 28 38 L48.58 38 A12 12 0 0 1 59.32 44.63 L96 118 L96 50 A12 12 0 0 1 108 38 L144 38 A80 80 0 0 1 144 198 L103.42 198 A12 12 0 0 1 92.68 191.37 L56 118 L56 186 A12 12 0 0 1 44 198 L28 198 A12 12 0 0 1 16 186 Z M136 158 L144 158 A40 40 0 0 0 144 78 L136 78 Z M183.6 135 L235.06 186.46 A6 6 0 0 1 235.06 194.94 L212.46 217.54 A6 6 0 0 1 212.46 209.06 L161 157.6 Z"
      />
    </svg>
  );
}
