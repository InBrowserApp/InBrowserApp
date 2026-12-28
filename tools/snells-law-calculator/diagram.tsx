import type { refract } from "./core/refraction"

export default function Diagram({
  angle,
  refraction,
}: ReturnType<typeof refract>) {
  function ray(degrees: number, incoming: boolean) {
    const r = (degrees * Math.PI) / 180
    const length = Math.min(100 / Math.cos(r), 164 / Math.sin(r))
    return (
      <g
        transform={
          incoming
            ? "rotate(180)"
            : refraction === undefined
              ? "scale(1 -1)"
              : undefined
        }
        className={
          incoming
            ? "text-sky-700 dark:text-sky-400"
            : "text-orange-700 dark:text-orange-400"
        }
        fill="currentColor"
      >
        <path
          d={`M0 0V36A36 36 0 0 0 ${36 * Math.sin(r)} ${36 * Math.cos(r)}Z`}
          fillOpacity=".17"
          stroke="currentColor"
        />
        <g transform={`rotate(${-degrees})`}>
          <path d={`M0 0V${length}`} stroke="currentColor" strokeWidth="3" />
          <path
            d="M-6 -7L0 7L6 -7Z"
            transform={`translate(0 ${length * 0.67}) rotate(${incoming ? 180 : 0})`}
          />
        </g>
      </g>
    )
  }
  return (
    <svg
      aria-hidden="true"
      direction="ltr"
      viewBox="-164 -100 328 200"
      className="w-full rounded-lg border bg-background"
    >
      <rect x="-164" width="328" height="100" className="fill-sky-500/10" />
      <path d="M-164 0H164" stroke="currentColor" opacity=".5" />
      <path
        d="M0 -100V100"
        strokeDasharray="5 4"
        stroke="currentColor"
        opacity=".65"
      />
      <text x={angle > 35 ? 22 : 120} y="-75" fill="currentColor">
        n₁
      </text>
      <text x="-150" y="87" fill="currentColor">
        n₂
      </text>
      {ray(angle, true)}
      {ray(refraction ?? angle, false)}
    </svg>
  )
}
