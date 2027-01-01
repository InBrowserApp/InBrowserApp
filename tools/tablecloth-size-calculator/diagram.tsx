import type { Fit, Shape } from "./core/cloth"
export function Diagram({
  fit,
  shape,
  label,
}: {
  fit: Fit
  shape: Shape
  label: string
}) {
  const { length, width, clothLength, clothWidth } = fit
  const scale = Math.min(
    288 / Math.max(length, clothLength),
    174 / Math.max(width, clothWidth)
  )
  const curved = shape === "round" || shape === "oval"
  const outline = (x: number, y: number, table: boolean) => {
    const w = x * scale,
      h = y * scale
    const style = {
      fill: "currentColor",
      fillOpacity: table ? 0.09 : 0.18,
      stroke: "currentColor",
      strokeWidth: 1.8,
      strokeDasharray: table ? "5 3" : undefined,
      className: table ? "text-foreground" : "text-teal-600 dark:text-teal-400",
    }
    return curved ? (
      <ellipse rx={w / 2} ry={h / 2} {...style} />
    ) : (
      <rect x={-w / 2} y={-h / 2} width={w} height={h} {...style} />
    )
  }
  function mark(table: number, cloth: number) {
    if (table === cloth) return null
    const a = (table * scale) / 2,
      b = (cloth * scale) / 2
    return (
      <path
        d={`M${a} -4v8 M${a} 0H${b} M${b} -4v8`}
        stroke="currentColor"
        strokeWidth="2.5"
        className={
          table > cloth
            ? "text-destructive"
            : "text-teal-800 dark:text-teal-300"
        }
      />
    )
  }
  return (
    <svg
      viewBox="-155 -96 310 192"
      role="img"
      aria-label={label}
      className="mx-auto w-full max-w-[22rem]"
    >
      {outline(clothLength, clothWidth, false)}
      {outline(length, width, true)}
      {mark(length, clothLength)}
      <g transform="rotate(-90)">{mark(width, clothWidth)}</g>
    </svg>
  )
}
