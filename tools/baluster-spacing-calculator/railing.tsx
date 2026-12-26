export function Railing({
  rows,
  ratio,
}: {
  rows: { offset: number }[]
  ratio: number
}) {
  return (
    <svg
      viewBox="0 0 620 156"
      aria-hidden="true"
      direction="ltr"
      className="w-full text-slate-600 dark:text-slate-300"
    >
      <g fill="currentColor">
        <rect x="6" y="6" width="24" height="142" rx="2" />
        <rect x="590" y="6" width="24" height="142" rx="2" />
        <rect x="30" y="16" width="560" height="12" />
        <rect x="30" y="124" width="560" height="12" />
      </g>
      {rows.map((row, i) => (
        <rect
          key={i}
          x={30 + 560 * row.offset}
          y="28"
          width={560 * ratio}
          height="96"
          className="fill-sky-700 dark:fill-sky-400"
        />
      ))}
      <path
        d="M30 4V152"
        strokeWidth={2}
        strokeDasharray="5 4"
        className="stroke-amber-600 dark:stroke-amber-300"
      />
    </svg>
  )
}
