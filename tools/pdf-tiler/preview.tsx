import { useId } from "react"

import { Label } from "@workspace/ui/components/ui/label"
import { LayoutGrid } from "@workspace/ui/icons"

import { toMillimeters } from "./core/layout"
import { PdfArtwork } from "./pdf-artwork"
import { selectClass } from "./settings"

import type { Layout, Size } from "./core/layout"
import type { Messages } from "./messages"

type ValidLayout = Extract<Layout, { sheet: unknown }>

export function AssemblyPreview({
  file,
  pages,
  layout,
  pageIndex,
  onPageChange,
  messages,
  lang,
}: {
  file: File
  pages: Size[]
  layout: ValidLayout | null
  pageIndex: number
  onPageChange: (index: number) => void
  messages: Messages
  lang: string
}) {
  const id = useId()
  const source = pages[pageIndex]!
  const formatter = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 })
  const originalSize = `${formatter.format(toMillimeters(source.width))} × ${formatter.format(toMillimeters(source.height))} mm`
  const grid = layout?.grids[pageIndex]

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-heading text-base font-medium">
          <LayoutGrid
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground"
          />
          {messages.preview}
        </h2>
        {pages.length > 1 && (
          <div className="flex items-center gap-2">
            <Label htmlFor={id} className="shrink-0">
              {messages.previewPage}
            </Label>
            <select
              id={id}
              className={`${selectClass} min-w-16`}
              value={pageIndex}
              onChange={(event) =>
                onPageChange(Number(event.currentTarget.value))
              }
            >
              {pages.map((_, index) => (
                <option key={index} value={index}>
                  {formatter.format(index + 1)}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
      <div
        className="grid min-h-52 place-items-center overflow-hidden rounded-lg border bg-muted/45 p-5 sm:min-h-64"
        dir="ltr"
      >
        <SheetDiagram
          file={file}
          source={source}
          pageIndex={pageIndex}
          layout={layout}
        />
      </div>
      {layout && grid && (
        <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-xs text-muted-foreground">
              {messages.sourceSize}
            </dt>
            <dd className="mt-1 font-medium">
              <bdi dir="ltr">{originalSize}</bdi>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">{messages.grid}</dt>
            <dd className="mt-1 font-medium">
              <bdi>
                {formatter.format(grid.columns)} × {formatter.format(grid.rows)}
              </bdi>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">{messages.total}</dt>
            <dd className="mt-1 font-medium" aria-live="polite">
              {formatter.format(layout.total)}
            </dd>
          </div>
        </dl>
      )}
    </>
  )
}

function SheetDiagram({
  file,
  source,
  pageIndex,
  layout,
}: {
  file: File
  source: Size
  pageIndex: number
  layout: ValidLayout | null
}) {
  const sheet = layout?.sheet
  const { columns, rows, sheets } = layout?.grids[pageIndex] ?? {
    columns: 1,
    rows: 1,
    sheets: 0,
  }
  const width = sheet
    ? (columns - 1) * sheet.step.width + sheet.content.width
    : source.width
  const height = sheet
    ? (rows - 1) * sheet.step.height + sheet.content.height
    : source.height

  return (
    <div
      aria-hidden="true"
      className="relative bg-background shadow-sm"
      style={{
        aspectRatio: width / height,
        width: `min(100%, ${Math.min(500, (310 * width) / height)}px)`,
      }}
    >
      <div
        className="absolute top-0 left-0 bg-white"
        style={{
          width: `${(source.width / width) * 100}%`,
          height: `${(source.height / height) * 100}%`,
        }}
      >
        <PdfArtwork file={file} pageNumber={pageIndex + 1} />
      </div>
      {sheet &&
        Array.from({ length: sheets }, (_, index) => (
          <div
            key={index}
            className="pointer-events-none absolute flex items-start justify-end border border-sky-700/80 bg-sky-500/[0.05] dark:border-sky-500/90"
            style={{
              left: `${(((index % columns) * sheet.step.width) / width) * 100}%`,
              top: `${((Math.floor(index / columns) * sheet.step.height) / height) * 100}%`,
              width: `${(sheet.content.width / width) * 100}%`,
              height: `${(sheet.content.height / height) * 100}%`,
            }}
          >
            {columns <= 8 && rows <= 12 && (
              <span className="m-0.5 me-1.5 rounded-sm bg-sky-900/90 px-1 text-[10px] leading-4 text-white">
                {index + 1}
              </span>
            )}
          </div>
        ))}
    </div>
  )
}
