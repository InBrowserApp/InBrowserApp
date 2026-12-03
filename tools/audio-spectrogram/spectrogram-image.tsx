import { useEffect, useRef } from "react"

import { MIN_LEVEL, ROWS, type Spectrogram } from "./core/spectrogram"

const colors = [
  [8, 11, 27],
  [39, 34, 82],
  [105, 51, 108],
  [187, 68, 85],
  [239, 133, 53],
  [255, 241, 153],
]
const colorRamp = Array.from({ length: 256 }, (_, index) => {
  const position = (index / 255) * (colors.length - 1)
  const start = Math.floor(position)
  const left = colors[start]!
  const right = colors[start + 1] ?? left
  return left.map((channel, i) =>
    Math.round(channel + (right[i]! - channel) * (position - start))
  )
})
export const spectrogramGradient = `linear-gradient(90deg, ${colors.map((rgb) => `rgb(${rgb.join(" ")})`).join(", ")})`

export function SpectrogramImage({
  levels,
  columns,
}: Pick<Spectrogram, "levels" | "columns">) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const context = canvas.current?.getContext("2d")
    if (!context) return
    const pixels = context.createImageData(columns, ROWS)
    for (let i = 0; i < levels.length; i++) {
      const index = Math.round(
        Math.min(1, Math.max(0, 1 - levels[i]! / MIN_LEVEL)) * 255
      )
      pixels.data.set(colorRamp[index]!, i * 4)
      pixels.data[i * 4 + 3] = 255
    }
    context.putImageData(pixels, 0, 0)
  }, [columns, levels])

  return (
    <canvas
      ref={canvas}
      width={columns}
      height={ROWS}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  )
}
