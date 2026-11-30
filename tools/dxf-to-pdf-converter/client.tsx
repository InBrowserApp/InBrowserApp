import { useMemo, useState } from "react"
import { exampleDrawing } from "@workspace/dxf-drawing/example"
import { exportSvg } from "@workspace/dxf-drawing/vector"
import { createVectorDrawingWorker } from "@workspace/dxf-drawing/worker"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Ruler } from "@workspace/ui/icons"
import { useMeshWorker } from "@workspace/ui/lib/use-mesh-worker"
import { PlotPanel } from "./plot-panel"
import type { DrawingResult } from "@workspace/dxf-drawing/worker"
import type { PaperSize } from "./plot"
import type English from "./messages/en.json"

export default function DxfToPdf({
  messages: m,
  lang,
}: {
  messages: typeof English
  lang: string
}) {
  const { result, status, run } = useMeshWorker<DrawingResult>(
    exampleDrawing,
    createVectorDrawingWorker,
    (file) => ({ file, lang })
  )
  const [filename, setFilename] = useState("")
  const [size, setSize] = useState<PaperSize>("a4")
  const kind = status ?? result?.data.kind
  const source =
    !status && result?.data.kind === "ready" ? result.data.drawing : undefined
  const drawing = useMemo(() => {
    if (!source) return undefined
    const visible = source.layers.filter((layer) => layer.visible)
    return exportSvg(source, new Set(visible.map((layer) => layer.name)))
  }, [source])
  const error =
    kind === "ready" && !drawing
      ? m.empty
      : kind && kind !== "ready" && kind !== "working"
        ? m[kind]
        : undefined

  function open(file?: File) {
    setFilename(file?.name ?? "")
    void run(file)
  }

  return (
    <div className="grid min-w-0 gap-3">
      <FileDropPicker
        name={filename || (source && result ? result.file.name : "")}
        accept=".dxf"
        formats=".dxf"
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
          filename={result.file.name}
          messages={m}
          lang={lang}
          size={size}
          onSize={setSize}
        />
      )}
    </div>
  )
}
