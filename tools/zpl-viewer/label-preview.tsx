import { useId } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Barcode,
  ChevronLeft,
  ChevronRight,
  Download,
} from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import type { Messages } from "./messages"
import type { Preview } from "./render-labels"

export type Busy = "preview" | "download" | null

export function LabelPreview({
  result,
  stale,
  page,
  setPage,
  busy,
  error,
  onDownload,
  lang,
  messages,
}: {
  result: Preview | null
  stale: boolean
  page: number
  setPage: (page: number) => void
  busy: Busy
  error: string
  onDownload: (result: Preview) => void
  lang: string
  messages: Messages
}) {
  const previewId = useId()
  const label = result?.labels[page]
  const url = useObjectUrl(label?.image ?? null)
  const number = new Intl.NumberFormat(lang)
  return (
    <section
      aria-labelledby={previewId}
      className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id={previewId} className="text-base font-semibold">
          {messages.labelPreview}
        </h2>
        {result && (
          <Button
            type="button"
            variant="outline"
            disabled={busy !== null}
            onClick={() => onDownload(result)}
          >
            <Download data-icon="inline-start" />
            {busy === "download" ? messages.downloading : messages.download}
          </Button>
        )}
      </div>

      <div
        className="grid min-h-76 min-w-0 place-items-center rounded-lg border bg-muted/45 p-3 sm:p-4"
        aria-busy={busy === "preview"}
      >
        {label && url ? (
          <img
            src={url}
            alt={messages.labelPreview}
            className="max-h-112 max-w-full object-contain shadow-sm outline outline-border [image-rendering:pixelated]"
          />
        ) : (
          <div className="grid justify-items-center gap-2 px-4 text-center text-sm text-muted-foreground">
            <Barcode className="size-7" aria-hidden="true" />
            <p>
              {busy === "preview"
                ? messages.rendering
                : stale
                  ? messages.stalePreview
                  : error
                    ? null
                    : messages.emptyPreview}
            </p>
          </div>
        )}
      </div>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {label?.clipped && (
        <p role="status" className="text-sm font-medium">
          {messages.clipped}
        </p>
      )}
      {result?.hasWarnings && (
        <p role="status" className="text-sm text-muted-foreground">
          {messages.renderWarning}
        </p>
      )}

      {result && result.labels.length > 1 && (
        <div className="flex items-center justify-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="icon"
            disabled={page === 0}
            aria-label={messages.prevLabel}
            onClick={() => setPage(page - 1)}
          >
            <ChevronLeft className="rtl:rotate-180" />
          </Button>
          <p role="status" className="text-sm tabular-nums">
            {messages.labelPosition
              .replace("{current}", number.format(page + 1))
              .replace("{total}", number.format(result.labels.length))}
          </p>
          <Button
            type="button"
            variant="outline"
            size="icon"
            disabled={page === result.labels.length - 1}
            aria-label={messages.nextLabel}
            onClick={() => setPage(page + 1)}
          >
            <ChevronRight className="rtl:rotate-180" />
          </Button>
        </div>
      )}
    </section>
  )
}
