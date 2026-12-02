import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import { Button } from "@workspace/ui/components/ui/button"
import {
  ChevronLeft,
  ChevronRight,
  Hand,
  RectangleHorizontal,
  Scan,
  Undo2,
  ZoomIn,
  ZoomOut,
} from "@workspace/ui/icons"

import type { Messages } from "./types"

type Props = {
  messages: Messages
  lang: string
  page: number
  total: number
  zoom: number
  pan: boolean
  canUndo: boolean
  busy: boolean
  onPage: (page: number) => void
  onZoom: (zoom: number) => void
  onPan: (pan: boolean) => void
  onUndo: () => void
}

export function Toolbar({
  messages,
  lang,
  page,
  total,
  zoom,
  pan,
  canUndo,
  busy,
  onPage,
  onZoom,
  onPan,
  onUndo,
}: Props) {
  const numbers = new Intl.NumberFormat(lang)
  const pageNumber = numbers.format(page)
  const pageCount = numbers.format(total)
  return (
    <div className="flex flex-wrap items-center justify-between gap-1 border-b px-2 py-1.5 sm:gap-2 sm:px-3 sm:py-2">
      <div className="flex min-w-0 flex-wrap items-center gap-1 max-sm:w-full">
        <Button
          type="button"
          size="sm"
          variant={pan ? "ghost" : "secondary"}
          aria-pressed={!pan}
          disabled={busy}
          className="max-sm:min-h-10"
          onClick={() => onPan(false)}
        >
          <RectangleHorizontal aria-hidden="true" />
          {messages.draw}
        </Button>
        <Button
          type="button"
          size="sm"
          variant={pan ? "secondary" : "ghost"}
          aria-pressed={pan}
          disabled={busy}
          className="max-sm:min-h-10"
          onClick={() => onPan(true)}
        >
          <Hand aria-hidden="true" />
          {messages.pan}
        </Button>
        <DocumentIconButton
          type="button"
          label={messages.undo}
          disabled={!canUndo || busy}
          onClick={onUndo}
        >
          <Undo2 aria-hidden="true" className="rtl:-scale-x-100" />
        </DocumentIconButton>
      </div>
      <div className="flex items-center gap-1">
        <DocumentIconButton
          type="button"
          label={messages.zoomOut}
          disabled={zoom <= 1 || busy}
          onClick={() => onZoom(zoom - 0.5)}
        >
          <ZoomOut aria-hidden="true" />
        </DocumentIconButton>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          title={messages.fitPage}
          aria-label={messages.fitPage}
          disabled={zoom === 1 || busy}
          className="touch-manipulation max-sm:min-h-10 max-sm:min-w-10 max-sm:px-1"
          onClick={() => onZoom(1)}
        >
          {zoom === 1 ? (
            <>
              <Scan className="sm:hidden" aria-hidden="true" />
              <span className="max-sm:sr-only">{messages.fitPage}</span>
            </>
          ) : (
            <bdi>
              {new Intl.NumberFormat(lang, { style: "percent" }).format(zoom)}
            </bdi>
          )}
        </Button>
        <DocumentIconButton
          type="button"
          label={messages.zoomIn}
          disabled={zoom >= 3 || busy}
          onClick={() => onZoom(zoom + 0.5)}
        >
          <ZoomIn aria-hidden="true" />
        </DocumentIconButton>
      </div>
      {total > 1 && (
        <div className="flex items-center gap-1">
          <DocumentIconButton
            type="button"
            label={messages.previousPage}
            disabled={page <= 1 || busy}
            onClick={() => onPage(page - 1)}
          >
            <ChevronLeft aria-hidden="true" className="rtl:-scale-x-100" />
          </DocumentIconButton>
          <span className="text-sm tabular-nums" role="status">
            <span className="max-sm:sr-only">
              {messages.page
                .replace("{page}", pageNumber)
                .replace("{total}", pageCount)}
            </span>
            <bdi
              dir="ltr"
              className="whitespace-nowrap sm:hidden"
              aria-hidden="true"
            >
              {pageNumber} / {pageCount}
            </bdi>
          </span>
          <DocumentIconButton
            type="button"
            label={messages.nextPage}
            disabled={page >= total || busy}
            onClick={() => onPage(page + 1)}
          >
            <ChevronRight aria-hidden="true" className="rtl:-scale-x-100" />
          </DocumentIconButton>
        </div>
      )}
    </div>
  )
}
