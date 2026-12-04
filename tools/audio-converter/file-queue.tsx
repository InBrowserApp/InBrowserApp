import { useId } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Download,
  FileMusic,
  LoaderCircle,
  Trash2,
  X,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Item, Job, Messages, Notice } from "./types"

export function FileQueue({
  items,
  job,
  notice,
  messages: m,
  lang,
  hasZip,
  removeFile,
  clearFiles,
  downloadZip,
}: {
  items: Item[]
  job: Job | null
  notice: Notice | null
  messages: Messages
  lang: string
  hasZip: boolean
  removeFile: (id: number) => void
  clearFiles: () => void
  downloadZip: () => void
}) {
  const prefix = useId()
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 })
  const disabled = Boolean(job)
  let status: string | undefined
  if (job?.kind === "zip") status = m.packaging
  if (job?.kind === "convert")
    status = job.id === undefined ? m.preparing : m.converting
  if (notice === "converted") status = m.converted

  function size(bytes: number) {
    if (bytes >= 1_000_000) return `${number.format(bytes / 1_000_000)} MB`
    if (bytes >= 1_000) return `${number.format(bytes / 1_000)} KB`
    return `${number.format(bytes)} B`
  }

  return (
    <div className="grid min-w-0 gap-3 border-t p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <p
          className="me-auto flex min-w-0 items-center gap-2 text-sm"
          role="status"
        >
          {job && (
            <LoaderCircle
              aria-hidden="true"
              className="size-4 shrink-0 motion-safe:animate-spin"
            />
          )}
          {status}
        </p>
        {hasZip && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-10 sm:min-h-8"
            disabled={disabled}
            onClick={downloadZip}
          >
            <Download data-icon="inline-start" aria-hidden="true" />
            {m.downloadZip}
          </Button>
        )}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-10 sm:size-8"
          aria-label={m.clearFiles}
          title={m.clearFiles}
          disabled={disabled}
          onClick={clearFiles}
        >
          <Trash2 aria-hidden="true" />
        </Button>
      </div>

      <ul className="grid gap-2">
        {items.map(({ id, file, result }) => (
          <li
            key={id}
            className="flex min-w-0 flex-wrap items-center gap-2 rounded-lg border bg-muted/20 py-2 ps-3 pe-2 sm:flex-nowrap"
          >
            <FileMusic
              aria-hidden="true"
              className="size-4 shrink-0 text-muted-foreground"
            />
            <div className="min-w-0 flex-1 basis-24 wrap-anywhere">
              <p className="text-sm font-medium">
                <bdi>{file.name}</bdi>
              </p>
              <p className="text-xs text-muted-foreground">
                <bdi>{size(file.size)}</bdi>
              </p>
              {result && (
                <p
                  id={`${prefix}-result-${id}`}
                  className="mt-1 text-xs text-muted-foreground"
                >
                  <bdi>{result.name}</bdi> · <bdi>{size(result.size)}</bdi>
                </p>
              )}
            </div>
            {result ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="min-h-10 sm:min-h-8"
                aria-describedby={`${prefix}-result-${id}`}
                onClick={() => downloadBlob(result, result.name)}
              >
                <Download data-icon="inline-start" aria-hidden="true" />
                {m.download}
              </Button>
            ) : result === null ? (
              <p className="text-sm text-destructive">{m.fileFailed}</p>
            ) : job?.kind === "convert" && job.id === id ? (
              <LoaderCircle
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground motion-safe:animate-spin"
              />
            ) : null}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-10 shrink-0 text-muted-foreground"
              disabled={disabled}
              aria-label={m.removeFile.replace(
                "{name}",
                () => `\u2068${file.name}\u2069`
              )}
              onClick={() => removeFile(id)}
            >
              <X aria-hidden="true" />
            </Button>
          </li>
        ))}
      </ul>
      {notice && notice !== "converted" && (
        <p role="alert" className="text-sm text-destructive">
          {m[notice]}
        </p>
      )}
    </div>
  )
}
