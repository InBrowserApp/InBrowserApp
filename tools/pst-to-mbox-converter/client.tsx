import { useEffect, useId, useRef, useState } from "react"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import {
  ArrowRight,
  ChevronDown,
  FileArchive,
  Folder,
} from "@workspace/ui/icons"
import type { Folder as MailFolder } from "./export"
import type messages from "./messages/en.json"
import type { Reply, Request } from "./worker"

type ExportStatus =
  | { kind: "idle" | "exporting" | "failed" }
  | Extract<Reply, { kind: "ready" }>

type Job = { file: File } & (
  | { kind: "indexing" | "invalid" }
  | {
      kind: "folders"
      folders: MailFolder[]
      selectedId: number | undefined
      status: ExportStatus
    }
)

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: typeof messages
}) {
  const inputId = useId()
  const workerRef = useRef<Worker>(null)
  const [job, setJob] = useState<Job | null>(null)
  const loaded = job?.kind === "folders" ? job : null
  const selected = loaded?.folders.find(({ id }) => id === loaded.selectedId)
  const status = loaded?.status
  const exporting = status?.kind === "exporting"
  const formatCount = new Intl.NumberFormat(lang)
  const countLabel = (count: number) =>
    m.count.replace("{count}", formatCount.format(count))

  useEffect(() => {
    return () => {
      workerRef.current?.terminate()
      workerRef.current = null
    }
  }, [])

  function choose(file: File) {
    workerRef.current?.terminate()
    setJob({ file, kind: "indexing" })
    const worker = new Worker(new URL("./worker.ts", import.meta.url), {
      type: "module",
    })
    workerRef.current = worker

    function receive(data: Reply) {
      if (workerRef.current !== worker) return
      if (data.kind === "folders") {
        setJob({
          ...data,
          file,
          selectedId: data.folders[0]?.id,
          status: { kind: "idle" },
        })
        return
      }
      setJob((current) => {
        if (data.kind === "invalid" || current?.kind !== "folders")
          return { file, kind: "invalid" }
        return {
          ...current,
          status: data.kind === "ready" ? data : { kind: "failed" },
        }
      })
    }
    worker.onmessage = ({ data }: MessageEvent<Reply>) => receive(data)
    worker.onerror = () => receive({ kind: "failed" })
    worker.postMessage({ file } satisfies Request)
  }

  function exportSelected() {
    if (!loaded || !selected) return
    setJob({ ...loaded, status: { kind: "exporting" } })
    workerRef.current?.postMessage({ folder: selected.id } satisfies Request)
  }

  return (
    <div className="grid gap-3">
      <FileDropPicker
        name={job?.file.name ?? ""}
        accept=".pst"
        formats=".pst"
        icon={FileArchive}
        labels={m}
        compactName
        onFile={choose}
      />
      {job?.kind === "indexing" && (
        <p role="status" className="flex items-center gap-2 px-1 py-2 text-sm">
          <Spinner aria-hidden="true" />
          {m.indexing}
        </p>
      )}
      {job?.kind === "invalid" && (
        <Alert variant="destructive">
          <AlertDescription>{m.invalid}</AlertDescription>
        </Alert>
      )}
      {loaded && !selected && (
        <p role="status" className="px-1 py-2 text-sm text-muted-foreground">
          {m.empty}
        </p>
      )}
      {loaded && selected && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <div className="flex flex-wrap items-end gap-3">
              <div className="grid min-w-0 flex-1 basis-64 gap-2">
                <Label htmlFor={inputId}>
                  <Folder
                    className="size-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                  {m.folder}
                </Label>
                <div className="relative min-w-0">
                  <select
                    id={inputId}
                    className="h-11 w-full min-w-0 appearance-none truncate rounded-md border border-input bg-background ps-3 pe-9 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 disabled:opacity-60"
                    aria-describedby={`${inputId}-hint`}
                    disabled={exporting}
                    value={selected.id}
                    onChange={(event) => {
                      setJob({
                        ...loaded,
                        selectedId: Number(event.currentTarget.value),
                        status: { kind: "idle" },
                      })
                    }}
                  >
                    {loaded.folders.map(({ id, label }) => (
                      <option key={id} value={id} dir="auto">
                        {label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                </div>
              </div>
              {status?.kind !== "ready" && (
                <Button
                  className="min-h-11 w-full sm:w-auto"
                  disabled={exporting}
                  onClick={exportSelected}
                >
                  {exporting ? (
                    <Spinner data-icon="inline-start" aria-hidden="true" />
                  ) : (
                    <ArrowRight
                      data-icon="inline-start"
                      className="rtl:rotate-180"
                      aria-hidden="true"
                    />
                  )}
                  {exporting ? m.exporting : m.export}
                </Button>
              )}
            </div>
            <p id={`${inputId}-hint`} className="text-sm text-muted-foreground">
              {countLabel(selected.count)} · {m.folderHint}
            </p>
            <p className="sr-only" role="status">
              {exporting ? m.exporting : ""}
            </p>
            {status?.kind === "failed" && (
              <Alert variant="destructive">
                <AlertDescription>{m.failed}</AlertDescription>
              </Alert>
            )}
            {status?.kind === "ready" && (
              <div className="grid gap-3 border-t pt-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div role="status" className="min-w-0 wrap-anywhere">
                    <p className="font-medium">{m.ready}</p>
                    <p className="text-sm text-muted-foreground">
                      <bdi>{status.filename}</bdi> · {countLabel(status.count)}
                    </p>
                  </div>
                  <DocumentDownload
                    file={status.file}
                    filename={status.filename}
                    label={m.download}
                    focusOnReady
                  />
                </div>
                {status.partial && (
                  <Alert>
                    <AlertDescription>{m.partial}</AlertDescription>
                  </Alert>
                )}
              </div>
            )}
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
