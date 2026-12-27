import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { initial, layout, nets, type Settings } from "./core/layout"
import type English from "./messages/en.json"

const sizes = [20, 25, 25.4, 30, 35, 38.1, 40, 45, 50, 50.8]
const inches: Record<number, string> = { 25.4: "1", 38.1: "1½", 50.8: "2" }
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base sm:text-sm dark:scheme-dark"

export default function PrintableShapeNets({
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
  const { paper, shape, edge, tabs, letters } = settings
  const sheet = layout(settings)
  const fmt = new Intl.NumberFormat(lang).format
  const busy = status === "busy"
  function change(update: Partial<Settings>) {
    set({ ...settings, ...update })
    setStatus("ready")
  }
  async function download() {
    setStatus("busy")
    try {
      const { createNet } = await import("./core/pdf")
      const bytes = await createNet(sheet, title + " · " + m[shape])
      downloadBlob(
        new Blob([bytes], { type: "application/pdf" }),
        shape +
          "-net-" +
          edge +
          "mm-" +
          paper +
          (tabs ? "-tabs" : "") +
          (letters ? "-letters" : "") +
          ".pdf"
      )
      setStatus("ready")
    } catch {
      setStatus("failed")
    }
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(17rem,2fr)_3fr]">
      <fieldset
        disabled={busy || status === "loading"}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <fieldset className="grid min-w-0">
          <legend className="text-sm font-medium">{m.shape}</legend>
          {(Object.keys(nets) as Settings["shape"][]).map((key) => (
            <label
              key={key}
              className="flex min-h-10 items-center gap-3 py-1 text-sm"
            >
              <input
                type="radio"
                className="size-4 shrink-0 accent-primary"
                name={id + "shape"}
                checked={shape === key}
                onChange={() => change({ shape: key })}
              />
              {m[key]}
            </label>
          ))}
        </fieldset>
        <div className="grid gap-2">
          <Label htmlFor={id + "paper"}>{m.paper}</Label>
          <select
            id={id + "paper"}
            value={paper}
            className={select}
            onChange={(e) =>
              change({ paper: e.target.value as Settings["paper"] })
            }
          >
            <option value="a4">A4</option>
            <option value="letter">{m.letter}</option>
          </select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor={id + "edge"}>{m.edge}</Label>
          <select
            id={id + "edge"}
            dir="ltr"
            value={edge}
            className={select}
            onChange={(e) => change({ edge: e.target.value })}
            aria-describedby={id + "equal"}
          >
            {sizes.map((n) => (
              <option key={n} value={n}>
                {fmt(n) + " mm" + (inches[n] ? " (" + inches[n] + " in)" : "")}
              </option>
            ))}
          </select>
          <p id={id + "equal"} className="text-sm text-muted-foreground">
            {m.equal}
          </p>
        </div>
        <div className="grid">
          {(["tabs", "letters"] as const).map((key) => (
            <label
              key={key}
              className="flex min-h-11 items-center gap-3 py-1 text-sm"
            >
              <input
                type="checkbox"
                className="size-4 shrink-0 accent-primary"
                checked={settings[key]}
                onChange={(e) => change({ [key]: e.target.checked })}
              />
              {m[key]}
            </label>
          ))}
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
        <p className="text-sm text-muted-foreground">{m.check}</p>
      </fieldset>
      <section className="grid min-w-0 justify-items-center gap-3 rounded-xl border bg-muted/40 p-3 sm:p-4">
        <div className="flex w-full flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.preview}</h2>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <span className="flex items-center gap-2">
              <span className="w-7 border-t-2 border-current" />
              {m.cut}
            </span>
            <span className="flex items-center gap-2">
              <span className="w-7 border-t-2 border-dashed border-current" />
              {m.fold}
            </span>
          </div>
        </div>
        <svg
          role="img"
          aria-label={m.preview + " · " + m[shape]}
          direction="ltr"
          viewBox={"0 0 " + sheet.width + " " + sheet.height}
          className="w-full bg-white shadow-sm"
          style={{
            maxWidth: (36 * sheet.width) / sheet.height + "rem",
            aspectRatio: sheet.width + "/" + sheet.height,
          }}
        >
          <g fill="none">
            {sheet.cuts.map((d, i) => (
              <path
                key={i}
                d={d}
                stroke="black"
                strokeWidth={1.1}
                vectorEffect="non-scaling-stroke"
              />
            ))}
            {sheet.folds.map((d, i) => (
              <path
                key={i}
                d={d}
                stroke="#4b5563"
                strokeWidth={0.9}
                strokeDasharray="4 2.4"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            <rect
              x={10}
              y={sheet.squareY}
              width={20}
              height={20}
              stroke="black"
              strokeWidth={0.9}
              vectorEffect="non-scaling-stroke"
            />
          </g>
          <g fontFamily="Arial, sans-serif" textAnchor="middle" fill="black">
            <text x={20} y={sheet.squareY + 11.225} fontSize={3.5}>
              20 mm
            </text>
            {sheet.labels.map(({ text, x, y }, i) => (
              <text
                key={i}
                x={x}
                y={y + sheet.fontSize * 0.35}
                fontSize={sheet.fontSize}
              >
                {text}
              </text>
            ))}
          </g>
        </svg>
        <dl
          aria-live="polite"
          className="grid w-full grid-cols-3 gap-2 text-center"
        >
          {(["faces", "edges", "vertices"] as const).map((key) => (
            <div key={key} className="grid content-start gap-1">
              <dt className="text-sm text-muted-foreground">{m[key]}</dt>
              <dd className="text-lg font-medium">{fmt(sheet[key])}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}
