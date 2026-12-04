import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import { ChevronLeft, ChevronRight } from "@workspace/ui/icons"
import { pageSize } from "./types"
import type { Messages } from "./types"

export function Pager({
  page,
  total,
  number,
  onPage,
  messages: m,
}: {
  page: number
  total: number
  number: Intl.NumberFormat
  onPage: (page: number) => void
  messages: Messages
}) {
  if (!total) return null
  const start = page * pageSize
  const end = Math.min(start + pageSize, total)
  return (
    <div className="flex shrink-0 items-center justify-between gap-2 border-t px-3 py-2">
      <p role="status" className="text-sm text-muted-foreground tabular-nums">
        {m.range
          .replace("{first}", number.format(start + 1))
          .replace("{last}", number.format(end))
          .replace("{total}", number.format(total))}
      </p>
      <div className="flex items-center gap-1">
        <DocumentIconButton
          label={m.previous}
          disabled={page === 0}
          onClick={() => onPage(page - 1)}
        >
          <ChevronLeft aria-hidden="true" className="rtl:rotate-180" />
        </DocumentIconButton>
        <DocumentIconButton
          label={m.next}
          disabled={end >= total}
          onClick={() => onPage(page + 1)}
        >
          <ChevronRight aria-hidden="true" className="rtl:rotate-180" />
        </DocumentIconButton>
      </div>
    </div>
  )
}
