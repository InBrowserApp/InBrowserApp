import { useMemo, useState } from "react"
import { exportSvg } from "@workspace/dxf-drawing/vector"
import { createVectorDrawingWorker } from "@workspace/dxf-drawing/worker"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Ruler } from "@workspace/ui/icons"
import { useMeshWorker } from "@workspace/ui/lib/use-mesh-worker"
import { PlotPanel } from "./plot-panel"
import type { PaperSize } from "@workspace/dxf-drawing/plot"
import type { DrawingResult } from "@workspace/dxf-drawing/worker"
import type { PlotMessages } from "./plot-panel"

type ConverterMessages = PlotMessages & {
  chooseFile: string
  changeFile: string
  dropHint: string
  privacy: string
  example: string
  reading: string
  failed: string
  binary?: string
  empty: string
}

export function DrawingPdfConverter({
  format,
  example,
  messages: m,
  lang,
  prepare,
}: {
  format: ".dxf" | ".dwg"
  example: () => Promise<File>
  messages: ConverterMessages
  lang: string
  prepare?: (file: File, signal: AbortSignal) => Promise<File>
}) {
  const { result, status, run } = useMeshWorker<DrawingResult>(
    example,
    createVectorDrawingWorker,
    (file) => ({ file, lang }),
    prepare
  )
  const [filename, setFilename] = useState("")
  const [size, setSize] = useState<PaperSize>("a4")
  const kind = status ?? result?.data.kind
  const source =
    !status && result?.data.kind === "ready" ? result.data.drawing : undefined
  const drawing = useMemo(() => source && exportSvg(source), [source])
  const name = result?.file.name ?? ""
  const stem = name.toLowerCase().endsWith(format)
    ? name.slice(0, -format.length)
    : name
  let error: string | undefined
  if (kind === "empty" || (kind === "ready" && !drawing)) {
    error = m.empty
  } else if (kind === "failed" || kind === "binary") {
    error = m[kind] ?? m.failed
  }

  function open(file?: File) {
    setFilename(file?.name ?? "")
    void run(file)
  }

  return (
    <div className="grid min-w-0 gap-3">
      <FileDropPicker
        name={filename || (source ? name : "")}
        accept={format}
        formats={format}
        icon={Ruler}
        labels={m}
        example={{ label: m.example, onClick: () => open() }}
        onFile={open}
      />
      <p
        role="status"
        className={
          kind === "working" ? "flex items-center gap-2 text-sm" : "sr-only"
        }
      >
        {kind === "working" && (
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
      {drawing && result && (
        <PlotPanel
          key={result.id}
          drawing={drawing}
          filename={`${stem || "drawing"}.pdf`}
          messages={m}
          lang={lang}
          size={size}
          onSize={setSize}
        />
      )}
    </div>
  )
}
