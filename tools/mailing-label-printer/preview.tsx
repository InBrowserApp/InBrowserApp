import { Button } from "@workspace/ui/components/ui/button"
import { ChevronLeft, ChevronRight, Printer } from "@workspace/ui/icons"

import type { Layout, SheetLabel } from "./core/labels"
import type englishMessages from "./messages/en.json"
import { LabelSheet } from "./sheet"

export type Messages = typeof englishMessages

export function SheetPreview({
  messages,
  number,
  addressCount,
  sheetCount,
  page,
  layout,
  labels,
  size,
  overflow,
  canPrint,
  onPageChange,
}: {
  messages: Messages
  number: Intl.NumberFormat
  addressCount: number
  sheetCount: number
  page: number
  layout: Layout
  labels: readonly SheetLabel[]
  size: number
  overflow: readonly number[]
  canPrint: boolean
  onPageChange: (page: number) => void
}) {
  return (
    <section className="grid min-w-0 gap-3 rounded-xl border bg-muted/40 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-heading text-lg font-semibold">
          {messages.preview}
        </h2>
        <Button
          type="button"
          className="h-11"
          disabled={!canPrint}
          onClick={() => window.print()}
        >
          <Printer data-icon="inline-start" />
          {messages.print}
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">{messages.printHint}</p>
      <div role="status" className="grid gap-2">
        {addressCount > 0 ? (
          <dl className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <div className="flex items-baseline gap-2">
              <dt>{messages.labels}</dt>
              <dd className="font-semibold">{number.format(addressCount)}</dd>
            </div>
            <div className="flex items-baseline gap-2">
              <dt>{messages.sheets}</dt>
              <dd className="font-semibold">{number.format(sheetCount)}</dd>
            </div>
          </dl>
        ) : (
          <p className="text-sm text-muted-foreground">{messages.empty}</p>
        )}
        {overflow.length > 0 && (
          <p className="text-sm text-destructive">
            {messages.tooLong.replace(
              "{number}",
              number.format(overflow[0]! + 1)
            )}
          </p>
        )}
      </div>
      <div className="overflow-hidden rounded-lg border">
        <LabelSheet
          layout={layout}
          labels={labels}
          number={number}
          size={size}
          overflow={overflow}
        />
      </div>
      {sheetCount > 1 && (
        <div className="flex items-center justify-between gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-11 aria-disabled:opacity-50"
            aria-label={messages.previous}
            aria-disabled={page === 0}
            onClick={() => onPageChange(Math.max(0, page - 1))}
          >
            <ChevronLeft className="rtl:rotate-180" />
          </Button>
          <p className="text-center text-sm" role="status">
            {messages.sheetPage
              .replace("{page}", number.format(page + 1))
              .replace("{total}", number.format(sheetCount))}
          </p>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-11 aria-disabled:opacity-50"
            aria-label={messages.next}
            aria-disabled={page === sheetCount - 1}
            onClick={() => onPageChange(Math.min(sheetCount - 1, page + 1))}
          >
            <ChevronRight className="rtl:rotate-180" />
          </Button>
        </div>
      )}
    </section>
  )
}
