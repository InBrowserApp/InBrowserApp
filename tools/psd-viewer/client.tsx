import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolPanelCard } from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FileArchive, FileImage, Layers } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { fileStem, layerFilename } from "./filenames"
import { LayerList } from "./layer-list"
import { PreviewCard, type Selection } from "./preview-card"
import type { PixelLayer } from "./model"
import type English from "./messages/en.json"
import type { Reply, Request } from "./worker"

type Document = NonNullable<Extract<Reply, { kind: "open" }>["result"]>
type Load = { file: File } & (
  | { kind: "reading" | "failed" }
  | { kind: "ready"; document: Document }
)

export default function Client({
  messages: m,
  lang,
}: {
  messages: typeof English
  lang: string
}) {
  const worker = useRef<Worker | null>(null)
  const pendingDownload = useRef<string | null>(null)
  const previewCard = useRef<HTMLDivElement>(null)
  const [load, setLoad] = useState<Load | null>(null)
  const [selection, setSelection] = useState<Selection | null>(null)
  const [exportStatus, setExportStatus] = useState<"working" | "failed" | null>(
    null
  )
  useEffect(() => () => worker.current?.terminate(), [])

  function open(file: File) {
    worker.current?.terminate()
    worker.current = null
    pendingDownload.current = null
    setLoad({ kind: "reading", file })
    setSelection(null)
    setExportStatus(null)
    const fail = () => {
      worker.current?.terminate()
      worker.current = null
      setLoad({ kind: "failed", file })
    }
    try {
      const active = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
      worker.current = active
      const onWorkerError = () => {
        if (worker.current === active) fail()
      }
      active.onerror = onWorkerError
      active.onmessageerror = onWorkerError
      active.onmessage = ({ data }: MessageEvent<Reply>) => {
        if (worker.current !== active) return
        switch (data.kind) {
          case "open":
            if (data.result) {
              setLoad({ kind: "ready", file, document: data.result })
            } else fail()
            break
          case "preview":
            setSelection((current) =>
              current?.layer.id === data.id
                ? { ...current, preview: data.png ?? null }
                : current
            )
            break
          case "export": {
            const name = pendingDownload.current
            pendingDownload.current = null
            setExportStatus(data.blob ? null : "failed")
            if (data.blob && name) downloadBlob(data.blob, name)
            break
          }
        }
      }
      active.postMessage({ kind: "open", file } satisfies Request)
    } catch {
      fail()
    }
  }

  function select(layer: PixelLayer | null, reveal: boolean) {
    if (reveal && window.matchMedia("(width < 48rem)").matches) {
      previewCard.current?.scrollIntoView({
        block: "start",
        behavior: "instant",
      })
    }
    if (!layer) {
      setSelection(null)
      return
    }
    if (selection?.layer.id === layer.id && selection.preview !== null) return
    setSelection({ layer })
    worker.current?.postMessage({
      kind: "preview",
      id: layer.id,
    } satisfies Request)
  }

  function exportFile(id: number | "zip", name: string) {
    if (!worker.current || pendingDownload.current) return
    pendingDownload.current = name
    setExportStatus("working")
    worker.current.postMessage({ kind: "export", id } satisfies Request)
  }

  const psd = load?.kind === "ready" ? load.document : null
  const exporting = exportStatus === "working"
  const source = fileStem(
    load?.file.name.replace(/\.psd$/i, "") ?? "",
    "design"
  )

  return (
    <div className="min-w-0 space-y-4">
      <FileDropPicker
        name={load?.file.name ?? ""}
        compactName
        accept=".psd"
        formats="PSD"
        icon={FileImage}
        labels={m}
        onFile={open}
      />
      {load?.kind === "reading" && (
        <p
          className="flex items-center gap-2 text-sm text-muted-foreground"
          role="status"
        >
          <Spinner aria-hidden="true" />
          {m.reading}
        </p>
      )}
      {load?.kind === "failed" && (
        <Alert variant="destructive">
          <AlertDescription>{m.invalid}</AlertDescription>
        </Alert>
      )}
      {psd && (
        <div className="grid min-w-0 gap-4 md:grid-cols-[minmax(0,1fr)_minmax(15rem,30%)]">
          <PreviewCard
            ref={previewCard}
            composite={psd.composite}
            size={psd.size}
            selection={selection}
            source={source}
            messages={m}
            lang={lang}
          />
          <ToolPanelCard
            role="region"
            aria-label={m.layers}
            className="min-w-0"
          >
            <header className="flex items-center gap-2 p-3 sm:px-4">
              <Layers
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <h2 className="font-semibold">{m.layers}</h2>
            </header>
            {psd.canExport && (
              <div className="space-y-2 border-b px-3 pb-3 sm:px-4">
                <Button
                  type="button"
                  className="min-h-11 w-full whitespace-normal sm:min-h-8"
                  aria-disabled={exporting || undefined}
                  onClick={() => exportFile("zip", `${source}-layers.zip`)}
                >
                  <FileArchive data-icon="inline-start" aria-hidden="true" />
                  {m.downloadZip}
                </Button>
                {exportStatus && (
                  <p
                    role={exporting ? "status" : "alert"}
                    className={
                      exporting
                        ? "flex items-center gap-2 text-sm text-muted-foreground"
                        : "text-sm text-destructive"
                    }
                  >
                    {exporting && <Spinner aria-hidden="true" />}
                    {exporting ? m.exporting : m.exportFailed}
                  </p>
                )}
              </div>
            )}
            <div className="flex-1 space-y-1 overflow-auto p-2 md:max-h-80">
              <Button
                type="button"
                variant={selection ? "ghost" : "secondary"}
                aria-pressed={!selection}
                className="min-h-11 w-full justify-start px-2 whitespace-normal"
                onClick={(event) => select(null, event.detail > 0)}
              >
                <FileImage
                  className="text-muted-foreground"
                  aria-hidden="true"
                />
                {m.design}
              </Button>
              {psd.layers.length ? (
                <LayerList
                  layers={psd.layers}
                  selected={selection?.layer.id ?? null}
                  exporting={exporting}
                  onSelect={select}
                  onDownload={(layer) =>
                    exportFile(layer.id, layerFilename(layer.name))
                  }
                  messages={m}
                />
              ) : (
                <p className="px-2 py-1 text-sm text-muted-foreground">
                  {m.noLayers}
                </p>
              )}
            </div>
          </ToolPanelCard>
        </div>
      )}
    </div>
  )
}
