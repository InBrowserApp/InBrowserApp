import type { Ref } from "react"

const colors = [
  "#136a68",
  "#4f46a3",
  "#b83858",
  "#a45013",
  "#15649d",
  "#744694",
]

function background(step: number) {
  const stops = colors.map(
    (color, i) => color + " " + i * step + "deg " + (i + 1) * step + "deg"
  )
  // The first sector is centered on the fixed pointer at three o'clock.
  const start = "from " + (90 - step / 2) + "deg"
  const divider = Math.min(0.55, step * 0.12)
  return `repeating-conic-gradient(${start}, #ffffff7d 0deg ${divider}deg, transparent ${divider}deg ${step}deg), repeating-conic-gradient(${start}, ${stops.join(",")})`
}

export default function Wheel({
  names,
  angle,
  wheelRef,
}: {
  names: string[]
  angle: number
  wheelRef: Ref<HTMLSpanElement>
}) {
  const step = 360 / (names.length || colors.length)
  // On a 216px wheel the inner edge of the labels has about 200px of circumference.
  const fontSize = Math.min(17, Math.floor(190 / names.length))
  return (
    <span
      dir="ltr"
      className="relative mx-auto block aspect-square w-full max-w-80 rounded-full border-4 border-background shadow-md ring-1 ring-border"
    >
      <span
        ref={wheelRef}
        className="absolute inset-0 overflow-hidden rounded-full"
        style={{
          background: names.length === 1 ? colors[0] : background(step),
          transform: "rotate(" + angle + "deg)",
        }}
      >
        {fontSize >= 11 &&
          names.map((name, i) => (
            <span
              key={i}
              className="absolute inset-0"
              style={{ transform: "rotate(" + i * step + "deg)" }}
            >
              <span
                dir="auto"
                className="absolute top-1/2 left-[65%] block w-[29%] -translate-y-1/2 truncate text-center leading-tight font-semibold text-white"
                style={{ fontSize }}
              >
                {name}
              </span>
            </span>
          ))}
      </span>
      <span className="absolute top-1/2 left-1/2 size-[16%] -translate-1/2 rounded-full border-4 border-white/50 bg-white shadow-md">
        <span className="absolute inset-[30%] rounded-full bg-slate-800" />
      </span>
      <svg
        className="absolute top-1/2 -right-3 size-8 -translate-y-1/2 drop-shadow-md"
        viewBox="0 0 32 32"
      >
        <path
          d="M3 16 26 4 Q29 3 29 7 L29 25 Q29 29 26 28Z"
          fill="#fbbf24"
          stroke="#422006"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}
