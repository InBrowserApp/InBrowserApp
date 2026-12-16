import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { layout, steps, type Settings } from "./core/grid"
import type English from "./messages/en.json"

export default function GraphPaperGenerator({
  messages: m,
  title,
}: {
  messages: typeof English
  title: string
}) {
  const id = useId()
  const [settings, setSettings] = useState<Settings>({
    paper: "a4",
    style: "square",
    spacing: "5",
    color: "gray",
  })
  const [status, setStatus] = useState<"loading" | "ready" | "busy" | "failed">(
    "loading"
  )
  useEffect(() => setStatus("ready"), [])
  const grid = layout(settings)
  const { width, height, xs, ys, lines, ink, radius } = grid
  const busy = status === "busy"
  const options = {
    paper: { a4: "A4", letter: m.letter },
    style: { square: m.square, major: m.major, dots: m.dots },
    spacing: Object.fromEntries(
      Object.keys(steps).map((value) => [
        value,
        value + " " + (value.includes("/") ? m.inch : m.mm),
      ])
    ),
    color: { gray: m.gray, blue: m.blue },
  }
  async function download() {
    setStatus("busy")
    try {
      const { createPaper } = await import("./core/pdf")
      const bytes = await createPaper(grid, title)
      const { paper, style, spacing, color } = settings
      const size = spacing.includes("/")
        ? spacing.replace("/", "-") + "in"
        : spacing + "mm"
      downloadBlob(
        new Blob([bytes], { type: "application/pdf" }),
        `graph-paper-${paper}-${style}-${size}-${color}.pdf`
      )
      setStatus("ready")
    } catch {
      setStatus("failed")
    }
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(16rem,2fr)_3fr]">
      <fieldset
        disabled={status === "loading" || busy}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        {(["paper", "style", "spacing", "color"] as const).map((key) => (
          <div key={key} className="grid min-w-0 gap-2">
            <Label htmlFor={id + key}>{m[key]}</Label>
            <select
              id={id + key}
              name={key}
              value={settings[key]}
              className="min-h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base focus-visible:outline-2 focus-visible:outline-ring sm:text-sm dark:scheme-dark"
              onChange={(event) => {
                setSettings({ ...settings, [key]: event.currentTarget.value })
                setStatus("ready")
              }}
            >
              {Object.entries(options[key]).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        ))}
        <Button
          type="button"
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
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <div className="flex justify-center rounded-xl border bg-muted/40 p-4">
        <svg
          role="img"
          aria-label={m.preview}
          viewBox={`0 0 ${width} ${height}`}
          className="max-h-[32rem] w-auto max-w-full bg-white shadow-sm"
          color={`rgb(${ink.join(",")})`}
        >
          {lines.map(({ weight, ...coords }, index) => (
            <line
              key={index}
              {...coords}
              stroke="currentColor"
              strokeWidth={weight}
            />
          ))}
          {!lines.length && (
            <>
              <defs>
                <g id={id + "row"} fill="currentColor">
                  {xs.map((x) => (
                    <circle key={x} cx={x} cy={0} r={radius} />
                  ))}
                </g>
              </defs>
              {ys.map((y) => (
                <use key={y} href={"#" + id + "row"} y={y} />
              ))}
            </>
          )}
        </svg>
      </div>
    </div>
  )
}
