import { rad } from "./angles"

export function Corner({ angle, label }: { angle: number; label: string }) {
  const half = (angle * rad) / 2
  function arc(r: number) {
    const x = 96 + r * Math.cos(half)
    const dy = r * Math.sin(half)
    return (
      "M96 84 L" +
      x +
      " " +
      (84 - dy) +
      " A" +
      r +
      " " +
      r +
      " 0 " +
      (angle > 180 ? 1 : 0) +
      " 1 " +
      x +
      " " +
      (84 + dy) +
      " Z"
    )
  }
  return (
    <svg
      viewBox="0 0 192 168"
      role="img"
      aria-label={label}
      className="mx-auto w-full max-w-52"
    >
      <path d={arc(76)} fill="#1477c0" fillOpacity={0.14} />
      <path
        d={arc(34)}
        fill="#2691dd"
        fillOpacity={0.32}
        stroke="#328ece"
        strokeWidth={1.5}
      />
      <path
        d={
          "M96 84l" +
          78 * Math.cos(half) +
          " " +
          -78 * Math.sin(half) +
          " M96 84l" +
          78 * Math.cos(half) +
          " " +
          78 * Math.sin(half)
        }
        stroke="currentColor"
        strokeWidth={4}
        strokeLinecap="round"
      />
      <path
        d="M96 84h78"
        stroke="currentColor"
        strokeWidth={2}
        strokeDasharray="5 4"
      />
    </svg>
  )
}

export function Profile({ angle, label }: { angle: number; label: string }) {
  const sin = Math.sin(angle * rad)
  const cos = Math.cos(angle * rad)
  const scale = 118 / Math.max(sin, cos)
  const x = 27 + scale * sin
  const y = 20 + scale * cos
  const r = Math.min(42, (y - 20) * 0.75)
  return (
    <svg
      viewBox="0 0 192 168"
      role="img"
      aria-label={label}
      className="mx-auto w-full max-w-52"
    >
      <path
        d={"M27 20 H" + x + " L27 " + y + " Z"}
        fill="#1477c0"
        fillOpacity={0.14}
      />
      <path
        d={
          "M27 " +
          y +
          "v-" +
          r +
          " A" +
          r +
          " " +
          r +
          " 0 0 1 " +
          (27 + r * sin) +
          " " +
          (y - r * cos) +
          " Z"
        }
        stroke="#328ece"
        strokeWidth={1.5}
        fill="#2691dd"
        fillOpacity={0.32}
      />
      <path
        d="M27 150V20H170"
        fill="none"
        stroke="currentColor"
        strokeWidth={4}
        strokeLinecap="round"
      />
      <line
        x1={27}
        y1={y}
        x2={x}
        y2={20}
        stroke="#328ece"
        strokeWidth={7}
        strokeLinecap="round"
      />
    </svg>
  )
}
