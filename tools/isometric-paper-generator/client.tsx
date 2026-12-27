import { useEffect, useId, useMemo, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Download, ZoomIn, ZoomOut } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { edges, initial, layout, type Settings } from "./core/layout"
import type English from "./messages/en.json"

const inches: Record<number, string> = { 6.35: "¼", 9.525: "⅜", 12.7: "½" }
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base sm:text-sm dark:scheme-dark"

export default function IsometricPaperGenerator({
  messages: m,
  title,
  lang,
}: {
  messages: typeof English
  title: string
  lang: string
}) {
  const id = useId()
  const [status, setStatus] = useState<"loading" | "ready" | "busy" | "failed">(
    "loading"
  )
  useEffect(() => setStatus("ready"), [])
  const [settings, set] = useState(initial)
  const [zoom, setZoom] = useState(false)
  const { paper, landscape, style, axis, edge, color } = settings
  const sheet = useMemo(() => layout(settings), [settings])
  const { width, height, lines, dots, ink, radius } = sheet
  const fmt = new Intl.NumberFormat(lang).format
  const check =
    fmt(edge * 5) +
    " mm" +
    (inches[edge] ? " (" + fmt((edge * 5) / 25.4) + " in)" : "")
  const busy = status === "busy"
  const disabled = busy || status === "loading"
  const options = {
    paper: { a4: "A4", letter: m.letter },
    style: { lines: m.lines, major: m.major, dots: m.dots },
    axis: { vertical: m.vertical, horizontal: m.horizontal },
    color: { gray: m.gray, blue: m.blue, black: m.black },
  }
  function change(update: Partial<Settings>) {
    set({ ...settings, ...update })
    setStatus("ready")
  }
  async function download() {
    setStatus("busy")
    try {
      const { createPaper } = await import("./core/pdf")
      const bytes = await createPaper(sheet, title + " · " + m[style])
      const filename = [
        "isometric",
        style,
        axis,
        edge + "mm",
        color,
        paper,
        landscape ? "landscape" : "portrait",
      ].join("-")
      downloadBlob(
        new Blob([bytes], { type: "application/pdf" }),
        filename + ".pdf"
      )
      setStatus("ready")
    } catch {
      setStatus("failed")
    }
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(17rem,2fr)_3fr]">
      <fieldset
        disabled={disabled}
        className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
      >
        {(["style", "axis"] as const).map((key) => (
          <fieldset key={key} className="min-w-0">
            <legend className="text-sm font-medium">{m[key]}</legend>
            <div className="flex flex-wrap gap-x-4">
              {Object.entries(options[key]).map(([value, caption]) => (
                <label
                  key={value}
                  className="flex min-h-11 min-w-0 items-center gap-2 text-sm"
                >
                  <input
                    type="radio"
                    name={id + key}
                    value={value}
                    checked={settings[key] === value}
                    onChange={() => change({ [key]: value })}
                    className="size-4 shrink-0 accent-primary"
                  />
                  {caption}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,8.5rem),1fr))] items-end gap-3">
          {(["color", "paper"] as const).map((key) => (
            <div key={key} className="grid min-w-0 gap-2">
              <Label htmlFor={id + key}>{m[key]}</Label>
              <select
                id={id + key}
                value={settings[key]}
                className={select}
                onChange={(e) => change({ [key]: e.target.value })}
              >
                {Object.entries(options[key]).map(([value, caption]) => (
                  <option key={value} value={value}>
                    {caption}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
        <label className="flex min-h-11 items-center gap-3 text-sm">
          <input
            type="checkbox"
            checked={landscape}
            className="size-4 shrink-0 accent-primary"
            onChange={(e) => change({ landscape: e.target.checked })}
          />
          {m.landscape}
        </label>
        <div className="grid gap-2">
          <Label htmlFor={id + "edge"}>{m.edge}</Label>
          <select
            id={id + "edge"}
            dir="ltr"
            value={edge}
            className={select}
            onChange={(e) =>
              change({ edge: Number(e.target.value) as Settings["edge"] })
            }
            aria-describedby={id + "hint"}
          >
            {edges.map((n) => (
              <option key={n} value={n}>
                {fmt(n) + " mm" + (inches[n] ? " (" + inches[n] + " in)" : "")}
              </option>
            ))}
          </select>
          <p id={id + "hint"} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
        </div>
        <Button
          className="h-auto min-h-11 w-full whitespace-normal"
          onClick={download}
        >
          <Download />
          {busy ? m.preparing : m.download}
        </Button>
        {status === "failed" && (
          <p role="alert" className="text-sm text-destructive">
            {m.failed}
          </p>
        )}
        <p aria-live="polite" className="text-sm text-muted-foreground">
          {m.check.replace("{length}", "\u2066" + check + "\u2069")}
        </p>
      </fieldset>
      <section className="grid min-w-0 justify-items-center gap-3 rounded-xl border bg-muted/40 p-3 sm:p-4">
        <div className="flex w-full items-center justify-between gap-2">
          <h2 className="font-medium">{m.preview}</h2>
          <Button
            size="icon"
            variant="outline"
            className="size-11 shrink-0"
            disabled={disabled}
            onClick={() => setZoom(!zoom)}
            title={zoom ? m.zoomOut : m.zoomIn}
            aria-label={zoom ? m.zoomOut : m.zoomIn}
          >
            {zoom ? <ZoomOut /> : <ZoomIn />}
          </Button>
        </div>
        <svg
          role="img"
          aria-label={[
            m.preview,
            m[style],
            m[axis],
            fmt(edge) + " mm",
            m[color],
          ].join(" · ")}
          direction="ltr"
          viewBox={(zoom
            ? [width / 3, height / 3, width / 3, height / 3]
            : [0, 0, width, height]
          ).join(" ")}
          className="w-full bg-white shadow-sm"
          style={{
            maxWidth: (36 * width) / height + "rem",
            aspectRatio: width + "/" + height,
          }}
          color={"rgb(" + ink.join(",") + ")"}
        >
          {/* Keep fine marks visible even when the sheet fits a small screen. */}
          {lines.map(({ start, end, weight }, i) => (
            <line
              key={i}
              x1={start.x}
              y1={start.y}
              x2={end.x}
              y2={end.y}
              stroke="currentColor"
              strokeWidth={weight * (zoom ? 6 : 4)}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {dots.map(({ x, y }, i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={radius}
              fill="currentColor"
              stroke="currentColor"
              strokeWidth={0.7}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
      </section>
    </div>
  )
}
