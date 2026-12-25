import { useId, useMemo, useRef, useState } from "react"
import { CopyImageButton } from "@workspace/ui/components/tool/copy-image-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Download } from "@workspace/ui/icons"
import { chartSvg } from "@workspace/ui/lib/chart-export"
import { exportPng } from "@workspace/ui/lib/svg-to-png"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { waveform } from "./core/wave"
import type { Messages } from "./client"

const sizes = [
  [1200, 400],
  [2400, 800],
  [1920, 1080],
] as const

export function Editor({
  levels,
  messages: m,
  file,
}: {
  levels: Float32Array
  messages: Messages
  file: File
}) {
  const id = useId()
  const svg = useRef<SVGSVGElement>(null)
  const [style, setStyle] = useState<"solid" | "bars">("bars")
  const [color, setColor] = useState("#6755dc")
  const [background, setBackground] = useState("#ffffff")
  const [transparent, setTransparent] = useState(true)
  const [size, setSize] = useState(0)
  const [status, setStatus] = useState<"saving" | "failed">()
  const [width, height] = sizes[size]!
  const viewHeight = (2400 * height) / width
  const path = useMemo(
    () => waveform(levels, style === "bars", viewHeight),
    [levels, style, viewHeight]
  )
  const conflict = !transparent && color === background
  async function save(format: "png" | "svg") {
    setStatus("saving")
    try {
      let blob = chartSvg(svg.current!)
      if (format === "png") {
        const url = URL.createObjectURL(blob)
        try {
          blob = await exportPng(url, 1)
        } finally {
          URL.revokeObjectURL(url)
        }
      }
      downloadBlob(
        blob,
        file.name.replace(/\.[^.]+$/, "") + "-waveform." + format
      )
      setStatus(undefined)
    } catch {
      setStatus("failed")
    }
  }
  function picker(
    label: string,
    value: string,
    change: (value: string) => void
  ) {
    return (
      <Label className="grid min-w-0 content-end gap-2 leading-snug">
        {label}
        <input
          type="color"
          value={value}
          onChange={(e) => change(e.target.value)}
          className="h-11 w-full cursor-pointer rounded-lg border bg-card p-1"
        />
      </Label>
    )
  }
  return (
    <fieldset
      disabled={status === "saving"}
      onChange={() => setStatus(undefined)}
      className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_19rem] [&_button]:min-h-11"
    >
      <div className="grid min-w-0 gap-4">
        <div
          className="overflow-hidden rounded-xl border bg-white"
          style={{
            backgroundImage:
              "conic-gradient(#e4e4e7 25%, transparent 0 50%, #e4e4e7 0 75%, transparent 0)",
            backgroundSize: "20px 20px",
          }}
        >
          <svg
            ref={svg}
            className="block h-auto w-full"
            role="img"
            aria-label={m.preview}
            width={width}
            height={height}
            viewBox={"0 0 2400 " + viewHeight}
          >
            {!transparent && (
              <rect width="100%" height="100%" fill={background} />
            )}
            <path fill={color} d={path} />
          </svg>
        </div>
      </div>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 lg:row-span-2">
        <div
          className="grid grid-cols-2 gap-2"
          role="group"
          aria-label={m.style}
        >
          {(["bars", "solid"] as const).map((key) => (
            <Button
              key={key}
              variant={style === key ? "default" : "outline"}
              aria-pressed={style === key}
              onClick={() => setStyle(key)}
            >
              {m[key]}
            </Button>
          ))}
        </div>
        <div className="grid gap-2">
          <Label htmlFor={id}>{m.size}</Label>
          <select
            id={id}
            dir="ltr"
            className="h-11 min-w-0 rounded-lg border bg-background px-3"
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
          >
            {sizes.map(([w, h], i) => (
              <option key={w} value={i}>
                {w} × {h}
              </option>
            ))}
          </select>
        </div>
        <div className={"grid gap-3 " + (transparent ? "" : "grid-cols-2")}>
          {picker(m.color, color, setColor)}
          {!transparent && picker(m.background, background, setBackground)}
        </div>
        <Label className="min-h-8 cursor-pointer leading-snug">
          <input
            type="checkbox"
            className="size-4 shrink-0 accent-primary"
            checked={transparent}
            onChange={(e) => setTransparent(e.target.checked)}
          />
          {m.transparent}
        </Label>
      </div>
      <div className="grid min-w-0 gap-2 lg:col-start-1">
        {conflict && (
          <p role="alert" className="text-sm text-destructive">
            {m.contrast}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          {(["png", "svg"] as const).map((format) => (
            <Button
              key={format}
              disabled={conflict}
              variant={format === "png" ? "default" : "outline"}
              onClick={() => void save(format)}
            >
              <Download aria-hidden />
              {m[format]}
            </Button>
          ))}
          <CopyImageButton
            key={[color, transparent ? null : background, style, size].join()}
            image={conflict ? null : async () => chartSvg(svg.current!)}
            messages={m}
          />
        </div>
        {status === "failed" && (
          <p role="alert" className="text-sm text-destructive">
            {m.exportError}
          </p>
        )}
      </div>
    </fieldset>
  )
}
