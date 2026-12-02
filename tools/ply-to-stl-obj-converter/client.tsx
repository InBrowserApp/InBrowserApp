import { useId, useState } from "react"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Box } from "@workspace/ui/icons"
import { useMeshWorker } from "@workspace/ui/lib/use-mesh-worker"
import sample from "./example.ply?raw"
import type {
  PlyConversion,
  PlyOutput,
} from "@workspace/model-mesh/ply-convert"
import type English from "./messages/en.json"

const formats = ["stl", "obj"] as const

function exampleFile() {
  return new File([sample], "ramp-block.ply")
}

function createWorker() {
  return new Worker(new URL("./convert.worker.ts", import.meta.url), {
    type: "module",
  })
}

export default function PlyConverter({
  messages: m,
}: {
  messages: typeof English
}) {
  const formatId = useId()
  const [format, setFormat] = useState<PlyOutput>("stl")
  const [source, setSource] = useState<File>()
  const [ready, setReady] = useState<{
    id: number
    blob: Blob
    filename: string
    format: PlyOutput
  }>()
  const { result, status, run } = useMeshWorker<PlyConversion, PlyOutput>(
    async () => exampleFile(),
    createWorker,
    (file, format) => ({ file, format })
  )
  if (result?.data.kind === "ready" && result.id !== ready?.id) {
    const { blob, format } = result.data
    const stem = result.file.name.replace(/\.ply$/i, "") || "model"
    setReady({ id: result.id, blob, filename: `${stem}.${format}`, format })
  }

  function open(file: File) {
    setSource(file)
    void run(file, format)
  }

  function changeFormat(next: PlyOutput) {
    setFormat(next)
    if (source) void run(source, next)
  }

  const limitation =
    !status && result && result.data.kind !== "ready" && m[result.data.kind]
  const previous = Boolean(status) || result?.id !== ready?.id
  return (
    <div className="grid min-w-0 gap-3">
      <FileDropPicker
        name={source?.name ?? ""}
        accept=".ply"
        formats=".ply"
        icon={Box}
        labels={m}
        onFile={open}
        example={{ label: m.example, onClick: () => open(exampleFile()) }}
      />
      <fieldset className="flex min-w-0 flex-wrap items-center gap-2">
        <legend className="sr-only">{m.format}</legend>
        <span aria-hidden="true" className="me-1 text-sm font-medium">
          {m.format}
        </span>
        {formats.map((value) => (
          <label
            key={value}
            className="flex min-h-10 cursor-pointer items-center gap-2 rounded-md border px-3 text-sm has-checked:border-primary has-checked:bg-muted"
          >
            <input
              type="radio"
              name={formatId}
              checked={format === value}
              onChange={() => changeFormat(value)}
              className="accent-primary"
            />
            {value.toUpperCase()}
          </label>
        ))}
      </fieldset>
      {status === "working" && (
        <p
          role="status"
          className="flex items-center gap-2 text-sm text-muted-foreground"
        >
          <Spinner aria-hidden="true" />
          {m.converting}
        </p>
      )}
      {status === "failed" && (
        <Alert variant="destructive">
          <AlertDescription>{m.failed}</AlertDescription>
        </Alert>
      )}
      {limitation && (
        <Alert>
          <AlertDescription className="items-start">
            <p>{limitation}</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => changeFormat("obj")}
            >
              {m.useObj}
            </Button>
          </AlertDescription>
        </Alert>
      )}
      {ready && (
        <ToolPanelCard>
          <ToolPanelCardContent className="flex flex-row flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <p className="text-sm text-muted-foreground">
                {previous ? m.previous : m.ready}
              </p>
              <p className="font-medium wrap-anywhere">
                <bdi>{ready.filename}</bdi>
              </p>
            </div>
            <DocumentDownload
              file={ready.blob}
              filename={ready.filename}
              label={m.download.replace("{format}", ready.format.toUpperCase())}
              focusOnReady
            />
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
