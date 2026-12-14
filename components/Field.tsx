export function Field() {
  return (
    <svg
      aria-hidden="true"
      className="field"
      viewBox="0 0 1600 850"
      preserveAspectRatio="none"
      fill="none"
    >
      {Array.from({ length: 86 }, (_, i) => (
        <path
          key={i}
          stroke="currentColor"
          strokeOpacity={0.11 + 0.17 * Math.sin(i / 23) ** 2}
          strokeWidth=".8"
          d={`M-20 ${260 + i * 6} C300 ${820 - i * 6} 500 ${-130 + i * 12} 800 ${400 + i * 3} S1320 ${980 - i * 12} 1620 ${120 + i * 7}`}
        />
      ))}
    </svg>
  );
}
