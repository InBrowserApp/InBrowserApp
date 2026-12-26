import { useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { svgFile, pdfFile } from "./export"
import { scales, type Pattern, type Unit } from "./core/pattern"
import type { Messages } from "./client"

export function Preview({
  m,
  pattern,
  lang,
  unit,
}: {
  m: Messages
  pattern: Pattern
  lang: string
  unit: Unit
}) {
  const [status, setStatus] = useState<"idle" | "busy" | "failed">("idle")
  const { width, height, cut, join, slant, angle, wrap } = pattern
  const formatter = new Intl.NumberFormat(lang, { maximumFractionDigits: 4 })
  const length = (n: number) => formatter.format(n / scales[unit])
  const [before, after] = m.print.split("{tool}")
  async function save(pdf: boolean) {
    setStatus("busy")
    try {
      const blob = pdf
        ? new Blob([await pdfFile(pattern)], { type: "application/pdf" })
        : new Blob([svgFile(pattern)], { type: "image/svg+xml" })
      downloadBlob(blob, "cone-template." + (pdf ? "pdf" : "svg"))
      setStatus("idle")
    } catch {
      setStatus("failed")
    }
  }
  return (
    <section className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-medium">{m.preview}</h2>
        <div className="flex flex-wrap gap-3 text-sm">
          <span className="flex items-center gap-2">
            <span className="w-6 border-t-2 border-current" />
            {m.cut}
          </span>
          {join && (
            <span className="flex items-center gap-2">
              <span className="w-6 border-t-2 border-dashed border-blue-500" />
              {m.join}
            </span>
          )}
        </div>
      </div>
      <div className="grid h-64 place-items-center rounded-lg bg-muted p-4 sm:h-80">
        <svg
          role="img"
          aria-label={m.preview}
          className="h-full min-h-0 w-full min-w-0 drop-shadow-sm"
          viewBox={`0 0 ${width} ${height}`}
        >
          <rect width={width} height={height} fill="white" />
          <path
            d={cut}
            fill="#eff6ff"
            stroke="#18181b"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          {join && (
            <path
              d={join}
              fill="none"
              stroke="#2563eb"
              strokeWidth="1.5"
              strokeDasharray="5 3"
              vectorEffect="non-scaling-stroke"
            />
          )}
        </svg>
      </div>
      <dl role="status" className="grid gap-3 sm:grid-cols-[1fr_1fr_1.4fr]">
        {[
          [m.slant, length(slant) + " " + unit],
          angle
            ? [m.angle, formatter.format(angle) + "°"]
            : [m.wrap, length(wrap) + " " + unit],
          [m.page, length(width) + " × " + length(height) + " " + unit],
        ].map(([key, value]) => (
          <div
            key={key}
            className="flex flex-wrap justify-between gap-1 sm:flex-col sm:justify-start"
          >
            <dt className="text-sm text-muted-foreground">{key}</dt>
            <dd className="font-medium tabular-nums">
              <bdi dir="ltr">{value}</bdi>
            </dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-2">
        <Button disabled={status === "busy"} onClick={() => save(true)}>
          <Download />
          {m.pdf}
        </Button>
        <Button
          disabled={status === "busy"}
          onClick={() => save(false)}
          variant="outline"
        >
          <Download />
          {m.svg}
        </Button>
      </div>
      {status === "failed" && (
        <p role="alert" className="text-sm text-destructive">
          {m.failed}
        </p>
      )}
      <p className="text-sm text-muted-foreground">
        {before}
        <a href="../pdf-tiler/" className="underline underline-offset-2">
          {m.tiler}
        </a>
        {after}
      </p>
    </section>
  )
}
