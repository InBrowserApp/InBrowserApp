import type { flight } from "./core/motion"
export function Graph({
  data,
  fraction,
  y,
}: {
  data: ReturnType<typeof flight>
  fraction: number
  y: number
}) {
  const top = (h: number) => 150 - (140 * h) / data.peak
  const left = data.range ? 10 : 200
  const x = left + (400 - 2 * left) * fraction
  return (
    <svg
      viewBox="0 0 400 164"
      aria-hidden="true"
      className="w-full rounded-lg bg-muted/40"
    >
      <path
        d="M10 10H390 M10 80H390 M105 10V150 M200 10V150 M295 10V150"
        strokeDasharray="4 4"
        className="stroke-muted-foreground/25"
      />
      <path
        d="M10 10V150H390"
        fill="none"
        className="stroke-muted-foreground"
      />
      <path
        d={`M${left} ${top(data.height)} Q200 ${top((data.height + data.curvature) / 2)} ${400 - left} 150`}
        fill="none"
        strokeWidth="3"
        className="stroke-sky-700 dark:stroke-sky-400"
      />
      <path
        d={`M${x} ${top(y)}V150`}
        strokeDasharray="4 3"
        className="stroke-foreground/60"
      />
      <circle
        cx={x}
        cy={top(y)}
        r="6"
        strokeWidth="2"
        className="fill-sky-700 stroke-background dark:fill-sky-400"
      />
    </svg>
  )
}
