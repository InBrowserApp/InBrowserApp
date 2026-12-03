import { ExpandableWorkspace } from "@workspace/ui/components/tool/expandable-workspace"
import { useState } from "react"
import { convertDwg } from "@workspace/dwg-conversion"
import { exampleDrawing } from "@workspace/dxf-drawing/example"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Ruler } from "@workspace/ui/icons"
import { useMeshWorker } from "@workspace/ui/lib/use-mesh-worker"
import { Measurement } from "./measurement"
import { createDrawingWorker } from "./worker"
import type { DrawingResult } from "./worker"
import type English from "./messages/en.json"

async function prepare(file: File, signal: AbortSignal) {
  return /\.dwg$/i.test(file.name) ? convertDwg(file, signal) : file
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: typeof English
  lang: string
}) {
  const [filename, setFilename] = useState("")
  const { result, status, run } = useMeshWorker<DrawingResult>(
    exampleDrawing,
    createDrawingWorker,
    (file) => ({ file, lang }),
    prepare
  )
  const kind = status ?? result?.data.kind
  const drawing =
    !status && result?.data.kind === "ready" ? result.data.drawing : undefined
  const error =
    kind === "failed" || kind === "empty" || kind === "binary"
      ? m[kind]
      : undefined

  function open(file?: File) {
    setFilename(file?.name ?? "")
    void run(file)
  }

  return (
    <ExpandableWorkspace
      label={m.preview}
      messages={m}
      active={Boolean(drawing)}
    >
      <div className="grid min-w-0 gap-4">
        <FileDropPicker
          name={filename || (drawing ? (result?.file.name ?? "") : "")}
          accept=".dwg,.dxf"
          formats=".dwg · .dxf"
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
        {drawing && (
          <Measurement
            key={result?.id}
            drawing={drawing}
            messages={m}
            lang={lang}
          />
        )}
      </div>
    </ExpandableWorkspace>
  )
}
