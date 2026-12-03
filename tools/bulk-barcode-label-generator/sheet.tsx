import { capacity, labelPosition, layouts } from "@workspace/label-sheets"
import type { Layout } from "@workspace/label-sheets"
import { Button } from "@workspace/ui/components/ui/button"
import { ChevronLeft, ChevronRight, Printer } from "@workspace/ui/icons"
import { useEffect, useState } from "react"
import type { CSSProperties } from "react"
import { createPortal, flushSync } from "react-dom"

import { captionMm, paddingMm } from "./core/codes"
import type { CodeType, Label } from "./core/codes"
import { fill } from "./messages"
import type { Controls } from "./messages"
import "./sheet.css"

function Sheet({
  layout,
  labels,
  format,
  printing = false,
}: {
  layout: Layout
  labels: Label[]
  format: CodeType
  printing?: boolean
}) {
  const { paperWidth, paperHeight, width, height } = layouts[layout]
  const length = (mm: number) =>
    printing ? `${mm}mm` : `${(100 * mm) / paperWidth}cqw`
  const slots = printing ? labels.length : capacity(layout)

  return (
    <div
      className={
        printing ? "bc-sheet bc-sheet-print" : "bc-sheet bc-sheet-preview"
      }
      dir="ltr"
      style={
        {
          "--bc-pad": length(paddingMm),
          "--bc-caption": length(captionMm),
          "--bc-font": length(2.7),
          "--bc-bar-height": length(12),
          aspectRatio: `${paperWidth} / ${paperHeight}`,
          width: printing ? `${paperWidth}mm` : "100%",
          height: printing ? `${paperHeight}mm` : undefined,
        } as CSSProperties
      }
    >
      {Array.from({ length: slots }, (_, slot) => {
        const { x, y } = labelPosition(layout, slot)
        const label = labels[slot]
        return (
          <div
            className="bc-label"
            key={slot}
            style={{
              left: `${(100 * x) / paperWidth}%`,
              top: `${(100 * y) / paperHeight}%`,
              width: `${(100 * width) / paperWidth}%`,
              height: `${(100 * height) / paperHeight}%`,
            }}
          >
            {label && (
              <>
                <svg
                  className={format === "QR" ? "bc-qr" : "bc-barcode"}
                  viewBox={`0 0 ${label.symbol.columns} ${label.symbol.rows}`}
                  preserveAspectRatio={
                    format === "QR" ? "xMidYMid meet" : "none"
                  }
                  width={
                    format === "QR"
                      ? "100%"
                      : length(0.44 * label.symbol.columns)
                  }
                  role="img"
                  aria-label={label.value}
                >
                  <title>{label.value}</title>
                  <path fill="#000" d={label.symbol.path} />
                </svg>
                {label.caption && (
                  <span className="bc-caption" dir="auto" title={label.caption}>
                    {label.caption}
                  </span>
                )}
              </>
            )}
          </div>
        )
      })}
    </div>
  )
}

export function Preview({
  layout,
  format,
  labels,
  page,
  setPage,
  messages,
  number,
}: {
  layout: Layout
  format: CodeType
  labels: Label[]
  page: number
  setPage: (page: number) => void
  messages: Controls
  number: (value: number) => string
}) {
  const slots = capacity(layout)
  const sheets = Math.ceil(labels.length / slots)
  const [printing, setPrinting] = useState(false)

  useEffect(() => {
    const before = () => {
      if (sheets) flushSync(() => setPrinting(true))
    }
    const after = () => setPrinting(false)
    window.addEventListener("beforeprint", before)
    window.addEventListener("afterprint", after)
    return () => {
      window.removeEventListener("beforeprint", before)
      window.removeEventListener("afterprint", after)
    }
  }, [sheets])

  return (
    <section className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="grid gap-1">
          <h2 className="text-base font-semibold">{messages.preview}</h2>
          <p className="text-sm text-muted-foreground" role="status">
            {sheets
              ? fill(messages.labelCount, {
                  labels: number(labels.length),
                  sheets: number(sheets),
                })
              : messages.noLabels}
          </p>
        </div>
        <Button type="button" disabled={!sheets} onClick={() => window.print()}>
          <Printer data-icon="inline-start" />
          {messages.print}
        </Button>
      </div>
      {sheets > 1 && (
        <div className="flex items-center justify-between gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            disabled={page === 0}
            aria-label={messages.previous}
            onClick={() => setPage(page - 1)}
          >
            <ChevronLeft className="rtl:rotate-180" />
          </Button>
          <p className="text-center text-sm" role="status">
            {fill(messages.page, {
              page: number(page + 1),
              total: number(sheets),
            })}
          </p>
          <Button
            type="button"
            variant="outline"
            size="icon"
            disabled={page === sheets - 1}
            aria-label={messages.next}
            onClick={() => setPage(page + 1)}
          >
            <ChevronRight className="rtl:rotate-180" />
          </Button>
        </div>
      )}
      <div className="rounded-lg border bg-muted/45 p-3 sm:p-5">
        <div className="mx-auto w-full max-w-[31rem] overflow-hidden rounded-sm bg-white shadow-sm ring-1 ring-black/10">
          <Sheet
            layout={layout}
            format={format}
            labels={labels.slice(page * slots, (page + 1) * slots)}
          />
        </div>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {messages.printHint}
      </p>
      {printing &&
        createPortal(
          <div className="bc-print" data-layout={layout}>
            {Array.from({ length: sheets }, (_, index) => (
              <Sheet
                key={index}
                layout={layout}
                format={format}
                labels={labels.slice(index * slots, (index + 1) * slots)}
                printing
              />
            ))}
          </div>,
          document.body
        )}
    </section>
  )
}
