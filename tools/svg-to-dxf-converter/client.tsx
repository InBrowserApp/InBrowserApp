import { useEffect, useId, useMemo, useRef, useState } from "react"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FileImage } from "@workspace/ui/icons"
import { unitScale } from "@workspace/svg-drawing/viewport"
import { example } from "./example"
import { OutlinePreview } from "./preview"
import type { encodeDxf } from "./core/dxf"
import type { DrawingUnit } from "@workspace/svg-drawing/viewport"
import type { Drawing } from "@workspace/svg-drawing/outlines"
import type English from "./messages/en.json"

type Result =
  | { state: "working" | "failed" | "empty"; filename: string }
  | {
      state: "ready"
      filename: string
      drawing: Drawing
      encode: typeof encodeDxf
    }

export default function Client({
  messages: m,
  lang,
}: {
  messages: typeof English
  lang: string
}) {
  const [result, setResult] = useState<Result>()
  const [unit, setUnit] = useState<DrawingUnit>("mm")
  const revision = useRef(0)
  const unitId = useId()
  const ready = result?.state === "ready" ? result : undefined
  const output = useMemo(
    () =>
      ready &&
      new Blob([ready.encode(ready.drawing, unit)], {
        type: "application/dxf",
      }),
    [ready, unit]
  )
  const error =
    result?.state === "failed"
      ? m.failed
      : result?.state === "empty"
        ? m.empty
        : undefined

  useEffect(
    () => () => {
      revision.current += 1
    },
    []
  )

  async function open(file: File, sample = false) {
    const request = ++revision.current
    const filename = file.name
    const pendingName = sample ? "" : filename
    setResult({ state: "working", filename: pendingName })
    try {
      const [source, { readDrawing }, { encodeDxf: encode }] =
        await Promise.all([
          file.text(),
          import("@workspace/svg-drawing/outlines"),
          import("./core/dxf"),
        ])
      if (request !== revision.current) return
      const drawing = readDrawing(source)
      setResult(
        drawing
          ? { state: "ready", filename, drawing, encode }
          : { state: "empty", filename: pendingName }
      )
    } catch {
      if (request === revision.current)
        setResult({ state: "failed", filename: pendingName })
    }
  }

  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 })
  const factor = unitScale(unit)
  const bounds = ready?.drawing.bounds
  const dimensions = bounds
    ? `${number.format((bounds.maxX - bounds.minX) * factor)} × ${number.format((bounds.maxY - bounds.minY) * factor)} ${unit}`
    : ""

  return (
    <div className="grid min-w-0 gap-3">
      <FileDropPicker
        name={result?.filename ?? ""}
        accept=".svg,image/svg+xml"
        formats=".svg"
        icon={FileImage}
        labels={m}
        example={{ label: m.example, onClick: () => void open(example, true) }}
        onFile={(file) => void open(file)}
      />
      <p
        role="status"
        className={
          result?.state === "working"
            ? "flex items-center gap-2 text-sm"
            : "sr-only"
        }
      >
        {result?.state === "working" && (
          <>
            <Spinner aria-hidden="true" />
            {m.reading}
          </>
        )}
      </p>
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {ready && output && (
        <div className="grid min-w-0 items-start gap-3 md:grid-cols-[minmax(0,1fr)_minmax(15rem,20rem)]">
          <OutlinePreview drawing={ready.drawing} label={m.preview} />
          <ToolPanelCard className="h-auto">
            <ToolPanelCardContent className="gap-4 [&>a]:min-h-11">
              <div className="grid gap-2">
                <label htmlFor={unitId} className="text-sm font-medium">
                  {m.units}
                </label>
                <select
                  id={unitId}
                  className="h-11 min-w-0 rounded-lg border border-input bg-background px-3 text-sm focus-visible:ring-2 focus-visible:ring-ring"
                  value={unit}
                  onChange={(event) =>
                    setUnit(event.currentTarget.value as DrawingUnit)
                  }
                >
                  <option value="mm">{m.millimeters}</option>
                  <option value="in">{m.inches}</option>
                </select>
              </div>
              <dl className="grid gap-1 text-sm">
                <dt className="text-muted-foreground">{m.size}</dt>
                <dd className="font-medium">
                  <bdi dir="ltr">{dimensions}</bdi>
                </dd>
              </dl>
              {ready.drawing.skipped && (
                <p className="text-sm text-muted-foreground">{m.omitted}</p>
              )}
              <DocumentDownload
                file={output}
                filename={`${ready.filename.replace(/\.svg$/i, "") || "drawing"}.dxf`}
                label={m.download}
                focusOnReady
              />
            </ToolPanelCardContent>
          </ToolPanelCard>
        </div>
      )}
    </div>
  )
}
