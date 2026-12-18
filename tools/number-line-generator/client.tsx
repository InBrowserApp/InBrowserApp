import { useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Download, RotateCcw } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { diagram, initial, steps } from "./core/ticks"
import type english from "./messages/en.json"

type Messages = typeof english
const defaults = { ...initial, paper: "A4", copies: 6 }
const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
const labelClass = "grid min-w-0 content-end gap-1.5 text-sm font-medium"
const buttonClass = "h-auto min-h-11 whitespace-normal"

export default function NumberLineGenerator({
  messages: m,
  title,
}: {
  messages: Messages
  title: string
}) {
  const [settings, set] = useState(defaults)
  const { paper, copies } = settings
  const [status, setStatus] = useState<"busy" | "failed" | null>(null)
  const ref = useRef<SVGSVGElement>(null)
  const error = useId()
  const d = diagram(settings)
  const summary = d
    ? m.summary
        .replace("{start}", "\u2066" + d.ticks[0]!.value + "\u2069")
        .replace("{end}", "\u2066" + d.ticks.at(-1)!.value + "\u2069")
        .replace("{step}", "\u2066" + settings.step + "\u2069")
    : ""
  function update(change: Partial<typeof defaults>) {
    set({ ...settings, ...change })
    setStatus(null)
  }
  async function download() {
    if (!d) return
    setStatus("busy")
    try {
      const { worksheet } = await import("./core/pdf")
      const bytes = await worksheet(d, paper, copies, title)
      downloadBlob(
        new Blob([bytes], { type: "application/pdf" }),
        "number-lines-" + paper + ".pdf"
      )
      setStatus(null)
    } catch {
      setStatus("failed")
    }
  }
  function svg() {
    const xml = new XMLSerializer().serializeToString(ref.current!)
    downloadBlob(new Blob([xml], { type: "image/svg+xml" }), "number-line.svg")
  }
  return (
    <fieldset
      disabled={status === "busy"}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid grid-cols-3 gap-3 md:grid-cols-[1fr_1fr_1fr_1.7fr]">
          <label className={labelClass}>
            {m.start}
            <Input
              className="h-11"
              dir="ltr"
              value={settings.start}
              aria-invalid={!d}
              aria-describedby={d ? undefined : error}
              onChange={(e) => update({ start: e.currentTarget.value })}
            />
          </label>
          <label className={labelClass}>
            {m.step}
            <select
              dir="ltr"
              className={selectClass}
              value={settings.step}
              onChange={(e) => update({ step: e.currentTarget.value })}
            >
              {steps.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className={labelClass}>
            {m.intervals}
            <select
              className={selectClass}
              value={settings.intervals}
              onChange={(e) =>
                update({ intervals: Number(e.currentTarget.value) })
              }
            >
              {Array.from({ length: 20 }, (_, i) => (
                <option key={i}>{i + 1}</option>
              ))}
            </select>
          </label>
          <label className={labelClass + " max-md:col-span-3"}>
            {m.labels}
            <select
              className={selectClass}
              value={settings.labels}
              onChange={(e) => update({ labels: e.currentTarget.value })}
            >
              {(["all", "ends", "none"] as const).map((k) => (
                <option key={k} value={k}>
                  {m[k]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={buttonClass}
            onClick={() => update({ ...initial, start: "-5" })}
          >
            {m.negative}
          </Button>
          <Button
            variant="outline"
            className={buttonClass}
            onClick={() => update({ ...initial, step: "1/4", intervals: 8 })}
          >
            {m.quarters}
          </Button>
          <Button
            variant="ghost"
            className={buttonClass + " ms-auto"}
            onClick={() => update(defaults)}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
      </div>
      {d ? (
        <div className="grid min-w-0 gap-2 rounded-xl border bg-card p-4">
          <div
            className="overflow-x-auto rounded-lg bg-white py-3"
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Dense diagrams need keyboard scrolling.
            tabIndex={0}
            dir="ltr"
            role="region"
            aria-label={m.preview}
          >
            <div style={{ minWidth: Math.ceil(11000 / d.size) }}>
              <svg
                ref={ref}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1100 166"
                width="1100"
                height="166"
                className="h-auto w-full"
                role="img"
                aria-label={
                  settings.labels === "all"
                    ? summary
                    : [
                        m.preview,
                        m.intervals + " " + settings.intervals,
                        settings.labels === "ends"
                          ? m.ends +
                            " \u2066" +
                            d.ticks[0]!.value +
                            " … " +
                            d.ticks.at(-1)!.value +
                            "\u2069"
                          : m.none,
                      ].join(", ")
                }
                direction="ltr"
                fontSize={d.size}
                fontFamily="Arial, sans-serif"
                textAnchor="middle"
              >
                <rect width="1100" height="166" fill="white" />
                <g stroke="#182234" strokeWidth="3" strokeLinecap="round">
                  {d.lines.map(([x1, y1, x2, y2], i) => (
                    <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
                  ))}
                </g>
                {d.text.map(({ x, y, label }, i) => (
                  <text key={i} x={x} y={y} fill="#182234">
                    {label}
                  </text>
                ))}
              </svg>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p role="status" className="text-sm font-medium">
              {summary}
            </p>
            <Button variant="outline" className={buttonClass} onClick={svg}>
              <Download />
              {m.svg}
            </Button>
          </div>
        </div>
      ) : (
        <p id={error} role="alert" className="text-sm text-destructive">
          {m.invalid}
        </p>
      )}
      <div className="grid min-w-0 grid-cols-2 items-end gap-3 rounded-xl border bg-card p-4 sm:grid-cols-3">
        <label className={labelClass}>
          {m.paper}
          <select
            className={selectClass}
            value={paper}
            onChange={(e) => update({ paper: e.currentTarget.value })}
          >
            <option>A4</option>
            <option value="Letter">{m.letter}</option>
          </select>
        </label>
        <label className={labelClass}>
          {m.copies}
          <select
            className={selectClass}
            value={copies}
            onChange={(e) => update({ copies: Number(e.currentTarget.value) })}
          >
            {[1, 2, 4, 6, 8].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <Button
          disabled={!d}
          className={buttonClass + " max-sm:col-span-2"}
          onClick={download}
        >
          <Download />
          {status === "busy" ? m.preparing : m.pdf}
        </Button>
      </div>
      {status === "failed" && (
        <p role="alert" className="text-sm text-destructive">
          {m.failed}
        </p>
      )}
    </fieldset>
  )
}
