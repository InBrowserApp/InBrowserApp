import { useEffect, useState } from "react"
import type {
  TileArchive,
  TileOpenError,
} from "@workspace/geospatial/tile-archive"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Layers } from "@workspace/ui/icons"
import { FileDropPicker } from "./file-drop-picker"
import { TileMapPreview, type TilePreviewMessages } from "./tile-archive-map"

export type TileArchiveMessages = TilePreviewMessages &
  Readonly<
    Record<
      | "chooseFile"
      | "changeFile"
      | "dropHint"
      | "example"
      | "privacy"
      | "opening"
      | TileOpenError,
      string
    >
  >

export function TileArchiveViewer({
  slug,
  extension,
  example,
  open,
  messages: m,
  lang,
}: {
  slug: string
  extension: string
  example: string
  open: (
    file: File | "example",
    signal: AbortSignal
  ) => Promise<TileArchive | TileOpenError>
  messages: TileArchiveMessages
  lang: string
}) {
  const [request, setRequest] = useState<{ file: File | "example" }>()
  const [result, setResult] = useState<TileArchive | TileOpenError>()
  useEffect(() => {
    if (!request) return
    const controller = new AbortController()
    let archive: TileArchive | undefined
    void (async () => {
      try {
        const next = await open(request.file, controller.signal)
        if (typeof next !== "string") archive = next
        if (controller.signal.aborted) archive?.close?.()
        else setResult(next)
      } catch {
        if (!controller.signal.aborted) setResult("invalid")
      }
    })()
    return () => {
      controller.abort()
      archive?.close?.()
    }
  }, [request, open])

  function load(file: File | "example") {
    setResult(undefined)
    setRequest({ file })
  }

  return (
    <section data-tool={slug} className="grid min-w-0 gap-4">
      <FileDropPicker
        accept={extension}
        formats={extension}
        icon={Layers}
        name={
          request?.file === "example" ? example : (request?.file.name ?? "")
        }
        labels={m}
        example={{ label: m.example, onClick: () => load("example") }}
        onFile={load}
      />
      {request && !result && (
        <p
          role="status"
          className="flex items-center gap-2 text-sm text-muted-foreground"
        >
          <Spinner aria-hidden="true" /> {m.opening}
        </p>
      )}
      {typeof result === "string" && (
        <Alert variant="destructive" role="alert">
          <AlertDescription>{m[result]}</AlertDescription>
        </Alert>
      )}
      {result && typeof result !== "string" && (
        <TileMapPreview archive={result} messages={m} lang={lang} />
      )}
    </section>
  )
}
