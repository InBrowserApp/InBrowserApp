import { useEffect, useMemo, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Input } from "@workspace/ui/components/ui/input"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Scissors, TriangleAlert } from "@workspace/ui/icons"
import { exampleFile } from "./example"
import { inspectDrawing } from "./inspect"
import { CuttingPreview } from "./preview"
import type { CuttingDrawing } from "./read"
import type Messages from "./messages/en.json"

type Opened = { name: string; drawing: CuttingDrawing }
type Unit = "raw" | "mm" | "in"

export default function Client({
  messages: m,
  lang,
}: {
  messages: typeof Messages
  lang: string
}) {
  const [opened, setOpened] = useState<Opened>()
  const [status, setStatus] = useState<"reading" | "invalid" | "empty">()
  const [unit, setUnit] = useState<Unit>("raw")
  const [maxWidth, setMaxWidth] = useState("")
  const [maxHeight, setMaxHeight] = useState("")
  const revision = useRef(0)
  const result = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (opened && document.activeElement === document.body)
      result.current?.focus()
  }, [opened])
  const scale = unit === "mm" ? 1 : unit === "in" ? 25.4 : undefined
  const report = useMemo(
    () => opened && inspectDrawing(opened.drawing, scale),
    [opened, scale]
  )
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  const measure = opened?.drawing.millimetersPerUnit || scale ? "mm" : ""
  const overSize =
    measure &&
    report &&
    ((Number(maxWidth) > 0 && report.width - Number(maxWidth) > 0.001) ||
      (Number(maxHeight) > 0 && report.height - Number(maxHeight) > 0.001))

  async function open(file: File, name = file.name) {
    const request = ++revision.current
    setStatus("reading")
    try {
      const { openDrawing } = await import("./read")
      const drawing = await openDrawing(file)
      if (request !== revision.current) return
      if (!drawing) {
        setStatus("empty")
        return
      }
      setOpened({ name, drawing })
      setUnit("raw")
      setStatus(undefined)
    } catch {
      if (request === revision.current) setStatus("invalid")
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <FileDropPicker
        name={opened?.name ?? ""}
        compactName
        icon={Scissors}
        accept=".svg,.dxf,image/svg+xml"
        formats="DXF · SVG"
        labels={m}
        onFile={(file) => void open(file)}
        example={{
          label: m.sample,
          onClick: () => void open(exampleFile(), m.sampleName),
        }}
      />
      {status === "reading" && (
        <p
          className="flex items-center gap-2 text-sm text-muted-foreground"
          role="status"
        >
          <Spinner />
          {m.reading}
        </p>
      )}
      {(status === "invalid" || status === "empty") && (
        <p role="alert" className="text-sm text-destructive">
          {m[status]}
          {opened ? ` ${m.previous}` : ""}
        </p>
      )}
      {opened && report && (
        <div
          ref={result}
          tabIndex={-1}
          className="grid min-w-0 gap-3 md:grid-cols-[minmax(0,1fr)_minmax(15rem,32%)]"
        >
          <CuttingPreview report={report} label={m.preview} />
          <div className="flex min-w-0 flex-col rounded-xl border bg-card">
            <dl className="grid grid-cols-2">
              {(
                [
                  [m.width, report.width],
                  [m.height, report.height],
                ] as const
              ).map(([label, value]) => (
                <div key={label} className="p-3">
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="mt-1 text-lg font-semibold">
                    <bdi>
                      {number.format(value)}
                      {measure ? ` ${measure}` : ""}
                    </bdi>
                  </dd>
                </div>
              ))}
              <div className="col-span-2 border-t p-3">
                <dt className="text-xs text-muted-foreground">{m.length}</dt>
                <dd className="mt-1 text-xl font-semibold">
                  <bdi>
                    {number.format(report.length)}
                    {measure ? ` ${measure}` : ""}
                  </bdi>
                </dd>
              </div>
              <div className="col-span-2 flex items-center justify-between gap-2 border-t px-3 py-2 text-sm">
                <dt className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-2.5 shrink-0 rounded-full bg-amber-400"
                  />
                  {m.openEnds}
                </dt>
                <dd className="font-mono">
                  {number.format(report.openEnds.length)}
                </dd>
              </div>
              <div className="col-span-2 flex items-center justify-between gap-2 border-t px-3 py-2 text-sm">
                <dt className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-1 w-3 shrink-0 border-t-2 border-dashed border-rose-500"
                  />
                  {m.duplicates}
                </dt>
                <dd className="font-mono">
                  {number.format(report.duplicates.length)}
                </dd>
              </div>
            </dl>
            {!opened.drawing.millimetersPerUnit && (
              <div className="border-t p-3">
                <label className="flex flex-wrap items-center gap-2 text-sm">
                  {m.drawingUnits}
                  <select
                    value={unit}
                    onChange={(event) => setUnit(event.target.value as Unit)}
                    className="min-h-9 min-w-0 rounded-md border bg-background px-2"
                  >
                    <option value="raw">{m.rawUnits}</option>
                    <option value="mm">{m.millimeters}</option>
                    <option value="in">{m.inches}</option>
                  </select>
                </label>
                <p className="mt-2 text-xs text-muted-foreground">
                  {m.unitless}
                </p>
              </div>
            )}
            {measure && (
              <details className="border-t p-3 text-sm">
                <summary className="cursor-pointer font-medium">
                  {m.checkSize}
                </summary>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <label className="grid gap-1 text-xs">
                    {m.maxWidth} ({measure})
                    <Input
                      type="number"
                      min="0"
                      step="any"
                      value={maxWidth}
                      onChange={(event) => setMaxWidth(event.target.value)}
                    />
                  </label>
                  <label className="grid gap-1 text-xs">
                    {m.maxHeight} ({measure})
                    <Input
                      type="number"
                      min="0"
                      step="any"
                      value={maxHeight}
                      onChange={(event) => setMaxHeight(event.target.value)}
                    />
                  </label>
                </div>
              </details>
            )}
            {overSize && (
              <p
                className="border-t p-3 text-sm text-destructive"
                role="status"
              >
                {m.overSize}
              </p>
            )}
            {(opened.drawing.omitted ||
              report.width === 0 ||
              report.height === 0) && (
              <div className="flex items-start gap-2 border-t p-3 text-xs text-muted-foreground">
                <TriangleAlert
                  className="size-4 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  {opened.drawing.omitted && <p>{m.omitted}</p>}
                  {(report.width === 0 || report.height === 0) && (
                    <p>{m.degenerate}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
