import { useEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, ZoomIn, ZoomOut } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { bounds, initial, plane, strokes } from "./core/plane"
import type english from "./messages/en.json"

const defaults = { ...initial, paper: "A4", copies: 1 }
const field = "grid min-w-0 content-end gap-1.5 text-sm font-medium"
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
const button = "h-auto min-h-11 whitespace-normal"
export default function CoordinatePlaneGenerator({
  messages: m,
  title,
}: {
  messages: typeof english
  title: string
}) {
  const [settings, set] = useState(defaults)
  const { quadrants, range, numbers, paper, copies } = settings
  const [status, setStatus] = useState<"busy" | "failed" | null>(null)
  const ref = useRef<SVGSVGElement>(null)
  const [zoomed, zoom] = useState(false)
  const viewport = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const view = viewport.current!
    view.scrollLeft =
      zoomed && quadrants === "four"
        ? (view.scrollWidth - view.clientWidth) / 2
        : 0
  }, [zoomed, quadrants])
  const d = plane(settings)
  const spacing = !d.step
    ? m.blank
    : d.step === 1
      ? m.every
      : m.spacing.replace("{step}", String(d.step))
  function interval(n: number) {
    return String(bounds(quadrants, n)).replace("-", "−") + " … " + n
  }
  function update(change: Partial<typeof defaults>) {
    set({ ...settings, ...change })
    setStatus(null)
  }
  async function download() {
    setStatus("busy")
    try {
      const { worksheet } = await import("./core/pdf")
      const bytes = await worksheet(d, paper, copies, title)
      downloadBlob(
        new Blob([bytes], { type: "application/pdf" }),
        "coordinate-planes-" + paper + ".pdf"
      )
      setStatus(null)
    } catch {
      setStatus("failed")
    }
  }
  function svg() {
    const xml = new XMLSerializer().serializeToString(ref.current!)
    downloadBlob(
      new Blob([xml], { type: "image/svg+xml" }),
      "coordinate-plane.svg"
    )
  }
  return (
    <fieldset
      disabled={status === "busy"}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(17rem,2fr)_3fr]"
    >
      <div className="grid min-w-0 content-start gap-4 self-start rounded-xl border bg-card p-4 sm:p-5">
        <label className={field}>
          {m.quadrants}
          <select
            className={select}
            value={quadrants}
            onChange={(e) => update({ quadrants: e.currentTarget.value })}
          >
            <option value="four">{m.four}</option>
            <option value="first">{m.first}</option>
          </select>
        </label>
        <label className={field}>
          {m.range}
          <select
            dir="ltr"
            className={select}
            value={range}
            onChange={(e) => update({ range: Number(e.currentTarget.value) })}
          >
            {[5, 10, 20].map((n) => (
              <option key={n} value={n}>
                {interval(n)}
              </option>
            ))}
          </select>
        </label>
        <label className={field}>
          {m.numbers}
          <select
            className={select}
            value={numbers}
            onChange={(e) => update({ numbers: e.currentTarget.value })}
          >
            {(["auto", "fives", "none"] as const).map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </label>
        <div className="grid grid-cols-2 gap-3 border-t pt-4">
          <label className={field}>
            {m.paper}
            <select
              className={select}
              value={paper}
              onChange={(e) => update({ paper: e.currentTarget.value })}
            >
              <option>A4</option>
              <option value="Letter">{m.letter}</option>
            </select>
          </label>
          <label className={field}>
            {m.copies}
            <select
              className={select}
              value={copies}
              onChange={(e) =>
                update({ copies: Number(e.currentTarget.value) })
              }
            >
              {[1, 2, 4].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button className={button + " grow"} onClick={download}>
            <Download aria-hidden="true" />
            {status === "busy" ? m.preparing : m.pdf}
          </Button>
          <Button className={button + " grow"} variant="outline" onClick={svg}>
            <Download aria-hidden="true" />
            {m.svg}
          </Button>
        </div>
        {status === "failed" && (
          <p role="alert" className="text-sm text-destructive">
            {m.failed}
          </p>
        )}
      </div>
      <div className="grid min-w-0 content-start gap-2">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold">{m.preview}</h2>
          <Button
            variant="outline"
            className="min-h-11 shrink-0"
            aria-label={zoomed ? m.zoomOut : m.zoomIn}
            onClick={() => zoom(!zoomed)}
          >
            {zoomed ? (
              <ZoomOut aria-hidden="true" />
            ) : (
              <ZoomIn aria-hidden="true" />
            )}
            <bdi dir="ltr">{zoomed ? "1×" : "2×"}</bdi>
          </Button>
        </div>
        <div
          ref={viewport}
          role="region"
          aria-label={m.preview}
          dir="ltr"
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Scroll the enlarged grid with arrow keys.
          tabIndex={zoomed ? 0 : undefined}
          className="min-w-0 overflow-x-auto rounded-xl border bg-white p-1 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        >
          <div className={zoomed ? "w-[200%]" : undefined}>
            <svg
              ref={ref}
              role="img"
              aria-label={[
                m.preview,
                quadrants === "four" ? m.four : m.first,
                "\u2066" + interval(range) + "\u2069",
                spacing,
              ].join(", ")}
              width="720"
              height="720"
              viewBox="0 0 720 720"
              className="h-auto w-full"
              direction="ltr"
            >
              <rect width="720" height="720" fill="white" />
              {strokes.map(({ key, width, color }) => (
                <g
                  key={key}
                  stroke={`rgb(${color.join(",")})`}
                  strokeWidth={width}
                  strokeLinecap="round"
                >
                  {d[key].map(([x1, y1, x2, y2], i) => (
                    <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
                  ))}
                </g>
              ))}
              <g
                fontSize="16"
                textRendering="geometricPrecision"
                fontFamily="Arial, sans-serif"
                fill="#141f2e"
                stroke="white"
                strokeWidth="3"
                paintOrder="stroke"
              >
                {d.labels.map(({ x, y, text, end }, i) => (
                  <text key={i} x={x} y={y} textAnchor={end ? "end" : "middle"}>
                    {text}
                  </text>
                ))}
              </g>
            </svg>
          </div>
        </div>
        <p role="status" className="text-sm text-muted-foreground">
          {spacing}
        </p>
      </div>
    </fieldset>
  )
}
