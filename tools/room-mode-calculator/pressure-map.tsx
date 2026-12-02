import { useEffect, useMemo, useRef } from "react"
import {
  axes,
  planeAxes,
  pressureSlice,
  type Coordinates,
  type Plane,
} from "./core/modes"
import type English from "./messages/en.json"

const resolution = 121
const low = [235, 245, 253]
const high = [19, 76, 143]

export function PressureMap({
  mode,
  dimensions,
  plane,
  position,
  label,
  labels: m,
}: {
  mode: Coordinates
  dimensions: Coordinates
  plane: Plane
  position: number
  label: string
  labels: typeof English
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [x, y] = planeAxes[plane]
  const ratio = dimensions[x] / dimensions[y]
  const { amplitudes, nodal } = useMemo(
    () => pressureSlice(mode, plane, position, resolution),
    [mode, plane, position]
  )

  useEffect(() => {
    const context = canvas.current!.getContext("2d")!
    const image = context.createImageData(resolution, resolution)
    for (const [index, value] of amplitudes.entries()) {
      for (let channel = 0; channel < 3; channel++) {
        image.data[index * 4 + channel] =
          low[channel]! + (high[channel]! - low[channel]!) * value
      }
      image.data[index * 4 + 3] = 255
    }
    context.putImageData(image, 0, 0)
  }, [amplitudes])

  return (
    <figure className="grid gap-3">
      <div className="grid justify-items-center gap-1 rounded-lg border bg-background p-2">
        <span className="justify-self-start text-xs text-muted-foreground">
          {m[axes[y]]}
        </span>
        <canvas
          ref={canvas}
          role="img"
          aria-label={label}
          width={resolution}
          height={resolution}
          className="block h-auto max-w-full rounded-sm"
          style={{ width: `min(100%, ${268 * ratio}px)`, aspectRatio: ratio }}
        />
        <span className="text-xs text-muted-foreground">{m[axes[x]]}</span>
      </div>
      {nodal && (
        <p role="status" className="text-xs text-muted-foreground">
          {m.nodalSlice}
        </p>
      )}
      <figcaption className="grid gap-1 text-xs">
        <div className="font-medium">{m.pressure}</div>
        <div
          dir="ltr"
          className="h-2 rounded-full border"
          style={{
            background: `linear-gradient(to right, rgb(${low.join(",")}), rgb(${high.join(",")}))`,
          }}
        />
        <div dir="ltr" className="flex justify-between text-muted-foreground">
          <span dir="auto">0 · {m.node}</span>
          <span dir="auto">1 · {m.antinode}</span>
        </div>
      </figcaption>
    </figure>
  )
}
