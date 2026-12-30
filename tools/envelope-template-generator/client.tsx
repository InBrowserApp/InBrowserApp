import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Download, RotateCcw } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  calculate,
  convert,
  fields,
  format,
  pages,
  presets,
  type Unit,
  type Paper,
  type Size,
} from "./core/pattern"
import { pdfFile } from "./pdf"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const selectClass =
  "h-11 min-w-0 w-full rounded-md border border-input bg-background px-2 text-base"
export default function EnvelopeTemplateGenerator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const [unit, setUnit] = useState<Unit>("mm")
  const [paper, setPaper] = useState<Paper>("A4")
  const [size, setSize] = useState<Size | "custom">("C6")
  function dimensions(size: Size, unit: Unit) {
    const [w, h] = presets[size]
    return { width: format(w, unit, lang), height: format(h, unit, lang) }
  }
  const [values, setValues] = useState(() => dimensions("C6", "mm"))
  const { errors, large, pattern: p } = calculate(values, unit, paper, lang)
  const [status, setStatus] = useState<"idle" | "busy" | "failed">("idle")
  const [before, after] = m.oversize.split("{tool}")
  return (
    <fieldset
      disabled={!ready || status === "busy"}
      className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      <div className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.dimensions}</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setUnit("mm")
              setPaper("A4")
              setSize("C6")
              setValues(dimensions("C6", "mm"))
              setStatus("idle")
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <label className="grid gap-1.5 text-sm font-medium">
          {m.preset}
          <select
            className={selectClass}
            value={size}
            onChange={(e) => {
              const next = e.target.value as Size | "custom"
              setSize(next)
              if (next !== "custom") setValues(dimensions(next, unit))
            }}
          >
            {Object.keys(presets).map((k) => (
              <option key={k} dir="ltr">
                {k}
              </option>
            ))}
            <option value="custom">{m.custom}</option>
          </select>
        </label>
        <div role="group" aria-label={m.unit} className="flex gap-2">
          {(["mm", "in"] as const).map((u) => (
            <Button
              key={u}
              className="flex-1"
              variant={u === unit ? "default" : "outline"}
              aria-pressed={u === unit}
              onClick={() => {
                if (u !== unit) {
                  setValues(convert(values, unit, u, lang))
                  setUnit(u)
                }
              }}
            >
              {u}
            </Button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-x-3">
          {fields.map((k) => (
            <div
              key={k}
              className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5"
            >
              <label htmlFor={id + k} className="text-sm font-medium">
                {m[k]}
              </label>
              <div className="relative">
                <Input
                  dir="ltr"
                  inputMode="decimal"
                  autoComplete="off"
                  className="h-11 pr-10 tabular-nums md:text-base"
                  id={id + k}
                  aria-invalid={errors[k]}
                  aria-describedby={errors[k] ? id + k + "error" : undefined}
                  value={values[k]}
                  onChange={(e) => {
                    setSize("custom")
                    setValues({
                      ...values,
                      [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                    })
                  }}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground">
                  {unit}
                </span>
              </div>
              {errors[k] && (
                <p
                  id={id + k + "error"}
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {m.invalid}
                </p>
              )}
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <label className="grid gap-1.5 text-sm font-medium">
          {m.paper}
          <select
            dir="ltr"
            className={selectClass}
            value={paper}
            onChange={(e) => setPaper(e.target.value as Paper)}
          >
            {Object.keys(pages).map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </label>
        {large && (
          <p role="alert" className="text-sm text-destructive">
            {m.large}
          </p>
        )}
      </div>
      {p && (
        <section className={panel}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-medium">{m.preview}</h2>
            <div className="flex flex-wrap gap-3 text-sm">
              <span className="flex items-center gap-2">
                <span className="w-6 border-t-2 border-current" />
                {m.cut}
              </span>
              <span className="flex items-center gap-2">
                <span className="w-6 border-t-2 border-dashed border-blue-500" />
                {m.fold}
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3 w-5 bg-slate-400" />
                {m.glue}
              </span>
            </div>
          </div>
          <div className="grid h-72 place-items-center rounded-lg bg-muted p-3 sm:h-80">
            <svg
              role="img"
              aria-label={m.preview}
              viewBox={`0 0 ${p.pageWidth} ${p.pageHeight}`}
              className="h-full min-h-0 w-full min-w-0 drop-shadow-sm"
            >
              <rect width={p.pageWidth} height={p.pageHeight} fill="white" />
              <g transform={`translate(${p.x} ${p.y})`}>
                <path
                  d={p.cut}
                  fill="#f8fafc"
                  stroke="#18181b"
                  strokeWidth="1.3"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={p.fold}
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="1.3"
                  strokeDasharray="5 3"
                  vectorEffect="non-scaling-stroke"
                />
                <path d={p.glue} fill="#94a3b8" />
              </g>
              <path
                d="M0 0 H50 M0 -1.5 V1.5 M50 -1.5 V1.5"
                transform={`translate(${p.pageWidth / 2 - 25} ${p.pageHeight - 8})`}
                stroke="#18181b"
                strokeWidth=".7"
              />
            </svg>
          </div>
          <div role="status" className="grid gap-2 text-sm">
            <div className="flex flex-wrap justify-between gap-1">
              <span>{m.page}</span>
              <bdi dir="ltr">
                {!p.oversized && paper + " · "}
                {format(p.pageWidth, unit, lang, 3)} ×{" "}
                {format(p.pageHeight, unit, lang, 3)} {unit}
              </bdi>
            </div>
            {p.oversized && (
              <p className="rounded-md bg-muted p-3">
                {before}
                <a
                  className="underline underline-offset-2"
                  href="../pdf-tiler/"
                >
                  {m.tiler}
                </a>
                {after}
              </p>
            )}
          </div>
          <Button
            onClick={async () => {
              setStatus("busy")
              try {
                downloadBlob(
                  new Blob([await pdfFile(p)], { type: "application/pdf" }),
                  "envelope-template.pdf"
                )
                setStatus("idle")
              } catch {
                setStatus("failed")
              }
            }}
          >
            <Download />
            {status === "busy" ? m.preparing : m.download}
          </Button>
          {status === "failed" && (
            <p role="alert" className="text-sm text-destructive">
              {m.failed}
            </p>
          )}
          <p className="text-sm text-muted-foreground">{m.print}</p>
        </section>
      )}
    </fieldset>
  )
}
