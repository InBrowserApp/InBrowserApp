import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, FileImage } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { encodeCursor, pixel } from "./core/cursor"
import { readPng } from "./image"
import type { Messages } from "./messages"

const center = { x: 0.5, y: 0.5 }

export default function PngToCurConverter({
  messages: m,
}: {
  messages: Messages
}) {
  const revision = useRef(0)
  const [image, setImage] = useState<Awaited<ReturnType<typeof readPng>>>()
  const [status, setStatus] = useState<"loading" | "error">()
  const [index, setIndex] = useState(1)
  const [point, setPoint] = useState(center)
  const frame = image?.frames[index]
  async function open(file: File) {
    const id = ++revision.current
    setStatus("loading")
    try {
      const next = await readPng(file)
      if (id !== revision.current) return
      setImage(next)
      setPoint(center)
      setStatus(undefined)
    } catch {
      if (id === revision.current) setStatus("error")
    }
  }
  return (
    <div className="grid min-w-0 gap-4 wrap-anywhere">
      <FileDropPicker
        name={image?.name ?? ""}
        accept="image/png,.png"
        formats="PNG · ≤ 32 MP"
        icon={FileImage}
        labels={{
          chooseFile: m.choose,
          changeFile: m.change,
          dropHint: m.drop,
        }}
        onFile={open}
      />
      {status === "loading" && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.loading}
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="text-sm text-destructive">
          {m.error}
        </p>
      )}
      {image && frame && (
        <ToolPanelCard>
          <ToolPanelCardContent className="grid min-w-0 gap-6 md:grid-cols-2">
            <div className="grid content-start gap-3">
              <h2 className="font-semibold">{m.hotspot}</h2>
              <p className="text-sm text-muted-foreground">{m.hint}</p>
              <div
                className="relative mx-auto aspect-square w-full max-w-80 cursor-crosshair rounded-lg bg-muted bg-[conic-gradient(var(--color-border)_25%,transparent_0_50%,var(--color-border)_0_75%,transparent_0)] bg-size-[20px_20px] select-none"
                onPointerUp={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect()
                  setPoint({
                    x: (e.clientX - rect.left) / rect.width,
                    y: (e.clientY - rect.top) / rect.height,
                  })
                }}
              >
                <img
                  src={frame.url}
                  alt={m.hotspot}
                  draggable={false}
                  className="size-full [image-rendering:pixelated]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute size-3 rounded-full border-2 border-white bg-red-600 ring-1 ring-black"
                  style={{
                    transform: "translate(-50%, -50%)",
                    left:
                      ((pixel(point.x, frame.size) + 0.5) / frame.size) * 100 +
                      "%",
                    top:
                      ((pixel(point.y, frame.size) + 0.5) / frame.size) * 100 +
                      "%",
                  }}
                />
              </div>
            </div>
            <div className="grid min-w-0 content-start gap-4">
              <fieldset className="grid min-w-0 grid-cols-4 gap-2">
                <legend className="mb-2 text-sm font-medium">
                  {m.size} (px)
                </legend>
                {image.frames.map(({ size }, i) => (
                  <Button
                    key={size}
                    variant={i === index ? "default" : "outline"}
                    aria-pressed={i === index}
                    onClick={() => setIndex(i)}
                  >
                    {size}
                  </Button>
                ))}
              </fieldset>
              <div dir="ltr">
                {(["x", "y"] as const).map((axis) => (
                  <label
                    key={axis}
                    className="flex items-center gap-3 text-sm font-medium"
                  >
                    {axis.toUpperCase()}
                    <input
                      type="range"
                      min="0"
                      max={frame.size - 1}
                      className="h-10 min-w-0 flex-1 accent-primary"
                      value={pixel(point[axis], frame.size)}
                      onChange={(e) =>
                        setPoint({
                          ...point,
                          [axis]: (e.target.valueAsNumber + 0.5) / frame.size,
                        })
                      }
                    />
                    <span className="w-6 tabular-nums">
                      {pixel(point[axis], frame.size)}
                    </span>
                  </label>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPoint(center)}
                >
                  {m.center}
                </Button>
              </div>
              <div
                className="flex min-h-24 items-center justify-center gap-4 rounded-lg border border-dashed bg-muted/30 p-3 text-sm text-muted-foreground"
                style={{
                  cursor:
                    'url("' +
                    frame.url +
                    '") ' +
                    pixel(point.x, frame.size) +
                    " " +
                    pixel(point.y, frame.size) +
                    ", auto",
                }}
              >
                <img
                  alt={m.actual}
                  src={frame.url}
                  className="shrink-0"
                  draggable={false}
                />
                <span>
                  {m.actual}
                  <span className="hidden [@media(hover:hover)]:block">
                    {m.test}
                  </span>
                </span>
              </div>
              <Button
                className="h-auto min-h-11 whitespace-normal"
                disabled={status === "loading"}
                onClick={() => {
                  const bytes = encodeCursor(
                    frame.size,
                    frame.pixels,
                    pixel(point.x, frame.size),
                    pixel(point.y, frame.size)
                  )
                  downloadBlob(
                    new Blob([bytes], { type: "image/x-icon" }),
                    (image.name.replace(/\.png$/i, "") || "cursor") + ".cur"
                  )
                }}
              >
                <Download aria-hidden="true" />
                {m.download}
              </Button>
            </div>
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
