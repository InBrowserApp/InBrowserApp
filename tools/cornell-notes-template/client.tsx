import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { layout, type Settings } from "./core/layout"
import type English from "./messages/en.json"

const options = {
  paper: ["a4", "letter"],
  style: ["lined", "grid", "blank"],
  side: ["left", "right"],
} as const

export default function CornellNotesTemplate({
  messages: m,
  lang,
  title,
}: {
  messages: typeof English
  lang: string
  title: string
}) {
  const id = useId()
  const [settings, setSettings] = useState<Settings>({
    paper: "a4",
    style: "lined",
    side: lang === "ar" || lang === "he" ? "right" : "left",
  })
  const [status, setStatus] = useState<"loading" | "ready" | "busy" | "failed">(
    "loading"
  )
  useEffect(() => setStatus("ready"), [])
  const page = layout(settings)
  const { width, height, frame, guides } = page
  const busy = status === "busy"
  const label = (value: Settings[keyof Settings]) =>
    value === "a4" ? "A4" : m[value]
  async function download() {
    setStatus("busy")
    try {
      const { createPaper } = await import("./core/pdf")
      const bytes = await createPaper(page, title)
      const { paper, style, side } = settings
      downloadBlob(
        new Blob([bytes], { type: "application/pdf" }),
        `cornell-notes-${paper}-${style}-${side}.pdf`
      )
      setStatus("ready")
    } catch {
      setStatus("failed")
    }
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(16rem,2fr)_3fr]">
      <fieldset
        disabled={status === "loading"}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        {(Object.keys(options) as (keyof Settings)[]).map((key) => (
          <div key={key} className="grid min-w-0 gap-2">
            <Label htmlFor={id + key}>{m[key]}</Label>
            <select
              id={id + key}
              name={key}
              disabled={busy}
              value={settings[key]}
              className="min-h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base focus-visible:outline-2 focus-visible:outline-ring sm:text-sm dark:scheme-dark"
              onChange={(event) => {
                setSettings({ ...settings, [key]: event.currentTarget.value })
                setStatus("ready")
              }}
            >
              {options[key].map((value) => (
                <option key={value} value={value}>
                  {label(value)}
                </option>
              ))}
            </select>
          </div>
        ))}
        <Button
          type="button"
          className="h-auto min-h-11 w-full whitespace-normal aria-busy:opacity-60"
          aria-busy={busy}
          aria-disabled={busy}
          aria-busy={busy}
          onClick={busy ? undefined : download}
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
          aria-label={[
            m.preview,
            m[settings.style],
            label(settings.paper),
            m.side + " · " + m[settings.side],
          ].join(" · ")}
          viewBox={`0 0 ${width} ${height}`}
          className="max-h-[32rem] w-auto max-w-full bg-white shadow-sm"
        >
          <g stroke="#b8b8b8" strokeWidth={0.36}>
            {guides.map((line, i) => (
              <line key={i} {...line} />
            ))}
          </g>
          <g stroke="#525252" strokeWidth={0.6}>
            {frame.map((line, i) => (
              <line key={i} {...line} />
            ))}
          </g>
        </svg>
      </div>
    </div>
  )
}
