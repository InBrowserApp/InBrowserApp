import { useEffect, useId, useRef, useState } from "react"
import { safeDownloadName } from "@workspace/archive/path"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download, FileArchive, Folder } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { kmlMime, makeKmz, supportItems, validateKml } from "./convert"
import type { Input, Messages } from "./client"

export function ResultPanel({
  file,
  input,
  messages: m,
  lang,
}: {
  file: File
  input: Input
  messages: Messages
  lang: string
}) {
  const archive = input.kind === "kmz" ? input.data : undefined
  const [selected, setSelected] = useState(archive?.main ?? "")
  const [supporting, setSupporting] = useState<ReturnType<typeof supportItems>>(
    []
  )
  const [status, setStatus] = useState<"working" | "error">()
  const working = status === "working"
  const task = useRef<AbortController>(null)
  const folder = useRef<HTMLInputElement>(null)
  const selectId = useId()
  const hintId = useId()
  useEffect(() => () => task.current?.abort(), [])

  const stem = file.name.replace(/\.[^.]*$/, "") || "map"
  const name = archive ? safeDownloadName(selected) : `${stem}.kmz`
  const count = new Intl.NumberFormat(lang).format(
    archive?.supporting ?? supporting.length
  )

  async function download() {
    if (task.current) return
    const controller = new AbortController()
    task.current = controller
    const { signal } = controller
    setStatus("working")
    try {
      let output: Blob
      if (archive) {
        const entry = await archive.archive.readEntry(selected)
        await validateKml(entry, signal)
        output = entry.slice(0, entry.size, kmlMime)
      } else output = await makeKmz(file, supporting, signal)
      if (!signal.aborted) {
        downloadBlob(output, name)
        setStatus(undefined)
      }
    } catch {
      if (!signal.aborted) setStatus("error")
    } finally {
      task.current = null
    }
  }

  return (
    <div data-suppress-language-suggestion className="space-y-4 p-4 sm:p-6">
      <div className="space-y-1">
        <h2 className="font-semibold">
          {archive ? m.extractTitle : m.packTitle}
        </h2>
        <p className="text-sm wrap-anywhere text-muted-foreground">
          <bdi>{name}</bdi>
        </p>
      </div>
      {archive ? (
        <dl className="grid grid-cols-[minmax(0,3fr)_minmax(0,1fr)] gap-4 rounded-md bg-muted/60 p-3 text-sm">
          <div className="min-w-0 space-y-1">
            <dt className="text-muted-foreground">
              {archive.documents.length > 1 ? (
                <label htmlFor={selectId}>{m.entry}</label>
              ) : (
                m.entry
              )}
            </dt>
            <dd className="font-medium wrap-anywhere">
              {archive.documents.length > 1 ? (
                <select
                  id={selectId}
                  className="h-9 w-full max-w-md rounded-md border border-input bg-background px-2 text-sm"
                  dir="ltr"
                  value={selected}
                  disabled={working}
                  onChange={(event) => {
                    setSelected(event.target.value)
                    setStatus(undefined)
                  }}
                >
                  {archive.documents.map((path) => (
                    <option key={path} value={path}>
                      {path}
                    </option>
                  ))}
                </select>
              ) : (
                <bdi>{selected}</bdi>
              )}
            </dd>
          </div>
          <div className="space-y-1">
            <dt className="text-muted-foreground">{m.supporting}</dt>
            <dd className="font-medium">{count}</dd>
          </div>
        </dl>
      ) : (
        <div className="space-y-2 rounded-md bg-muted/60 p-3">
          <p id={hintId} className="text-sm text-muted-foreground">
            {m.folderHint}
          </p>
          <input
            ref={folder}
            type="file"
            hidden
            {...{ webkitdirectory: "" }}
            onChange={(event) => {
              const files = Array.from(event.target.files ?? [])
              if (files.length) {
                setSupporting(supportItems(file, files))
                setStatus(undefined)
              }
              event.target.value = ""
            }}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={working}
              aria-describedby={hintId}
              onClick={() => folder.current?.click()}
            >
              <Folder aria-hidden="true" data-icon="inline-start" />
              {m.folder}
            </Button>
            {supporting.length > 0 && (
              <>
                <span className="text-sm">
                  {m.supporting} <bdi>({count})</bdi>
                </span>
                <Button
                  variant="ghost"
                  disabled={working}
                  onClick={() => {
                    setSupporting([])
                    setStatus(undefined)
                  }}
                >
                  {m.clearFolder}
                </Button>
              </>
            )}
          </div>
        </div>
      )}
      {status === "error" && (
        <Alert variant="destructive" role="alert">
          <AlertDescription>{m.exportError}</AlertDescription>
        </Alert>
      )}
      <div className="flex flex-wrap gap-2 *:w-full sm:*:w-auto">
        <Button disabled={working} onClick={() => void download()}>
          {working ? (
            <Spinner aria-hidden="true" />
          ) : (
            <Download aria-hidden="true" data-icon="inline-start" />
          )}
          {working ? m.working : archive ? m.downloadKml : m.downloadKmz}
        </Button>
        {archive && (
          <Button
            variant="outline"
            onClick={() =>
              downloadBlob(
                file.slice(0, file.size, "application/zip"),
                `${stem}.zip`
              )
            }
          >
            <FileArchive aria-hidden="true" data-icon="inline-start" />
            {m.downloadZip}
          </Button>
        )}
      </div>
    </div>
  )
}
