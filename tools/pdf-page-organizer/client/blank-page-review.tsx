import { useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Label } from "@workspace/ui/components/ui/label"
import { Trash2 } from "@workspace/ui/icons"

import { PagePreview } from "./page-preview"
import type {
  PdfPageEntry,
  PdfPageOrganizerMessages,
  PdfPagePreview,
} from "./types"

export function BlankPageReview({
  candidates,
  disabled,
  messages,
  onRemove,
  pageCount,
  previews,
}: {
  candidates: readonly PdfPageEntry[]
  disabled: boolean
  messages: PdfPageOrganizerMessages
  onRemove: (pageIds: ReadonlySet<string>) => void
  pageCount: number
  previews: Readonly<Record<number, PdfPagePreview>>
}) {
  const [kept, setKept] = useState<ReadonlySet<string>>(() => new Set())
  const { blankPages: m } = messages
  if (!candidates.length) return <p role="status">{m.none}</p>

  const selected = new Set(candidates.map(({ id }) => id))
  for (const id of kept) selected.delete(id)
  const removesAll = selected.size === pageCount

  return (
    <section className="flex min-w-0 flex-col gap-3" aria-label={m.review}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{m.keepHint}</p>
        <Button
          type="button"
          size="sm"
          className="h-auto min-h-11 whitespace-normal"
          disabled={disabled || !selected.size || removesAll}
          onClick={() => onRemove(selected)}
        >
          <Trash2 data-icon="inline-start" aria-hidden="true" />
          {m.remove}
        </Button>
      </div>
      {removesAll && (
        <p role="status" className="text-sm text-muted-foreground">
          {messages.noPagesError}
        </p>
      )}
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-[repeat(auto-fill,minmax(13rem,1fr))]">
        {candidates.map((page) => (
          <li
            key={page.id}
            className="flex min-w-0 flex-col gap-2 rounded-md border p-2"
          >
            <div className="aspect-[3/4]">
              <PagePreview
                page={page}
                preview={previews[page.sourcePageNumber]}
                messages={messages}
                isRenderingPreviews={false}
                previewError=""
              />
            </div>
            <Label className="flex min-h-11 items-center gap-2 wrap-anywhere">
              <Checkbox
                aria-label={m.include.replace(
                  "{page}",
                  String(page.sourcePageNumber)
                )}
                checked={selected.has(page.id)}
                disabled={disabled}
                onCheckedChange={(checked) => {
                  setKept((current) => {
                    const next = new Set(current)
                    if (checked) next.delete(page.id)
                    else next.add(page.id)
                    return next
                  })
                }}
              />
              {messages.sourcePageLabel} {page.sourcePageNumber}
            </Label>
          </li>
        ))}
      </ul>
    </section>
  )
}
