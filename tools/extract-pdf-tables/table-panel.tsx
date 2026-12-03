import { CopyTableButton } from "@workspace/ui/components/tool/copy-table-button"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Download, LoaderCircle, Plus, Trash2 } from "@workspace/ui/icons"
import { insertDivider } from "./core/table"
import type { Area, Messages } from "./types"

export type Format = "csv" | "xlsx"

export function TablePanel({
  rows,
  area,
  columns,
  noText,
  saving,
  exportError,
  messages,
  onColumns,
  onExport,
}: {
  rows: string[][]
  area: Area | undefined
  columns: number[]
  noText: boolean
  saving: Format | null
  exportError: boolean
  messages: Messages
  onColumns: (columns: number[] | undefined) => void
  onExport: (format: Format) => void
}) {
  const downloads = [
    { format: "xlsx", label: messages.downloadExcel, variant: "default" },
    { format: "csv", label: messages.downloadCsv, variant: "outline" },
  ] as const

  return (
    <Card className="min-w-0 gap-4 py-4">
      <CardHeader className="px-4">
        <CardTitle>{messages.tablePreview}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 px-4">
        {area && rows.length ? (
          <>
            <div
              role="region"
              aria-label={messages.tablePreview}
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling in the table preview.
              tabIndex={0}
              dir="ltr"
              className="max-h-[34rem] overflow-auto rounded-lg border focus-visible:outline-2 focus-visible:outline-ring"
            >
              <table className="min-w-full border-separate border-spacing-0 text-sm">
                <tbody>
                  {rows.map((row, index) => (
                    <tr key={index} className="odd:bg-muted/35">
                      {row.map((cell, column) => (
                        <td
                          key={column}
                          dir="auto"
                          className="min-w-20 border-e border-b px-3 py-2 align-top whitespace-pre-wrap last:border-e-0"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-wrap gap-2">
              <CopyTableButton rows={() => rows} messages={messages} />
              {downloads.map(({ format, label, variant }) => (
                <Button
                  key={format}
                  type="button"
                  variant={variant}
                  disabled={Boolean(saving)}
                  onClick={() => onExport(format)}
                  className="min-h-10"
                >
                  {saving === format ? (
                    <LoaderCircle className="animate-spin" aria-hidden="true" />
                  ) : (
                    <Download data-icon="inline-start" aria-hidden="true" />
                  )}
                  {label}
                </Button>
              ))}
            </div>
            {exportError && (
              <p role="alert" className="text-sm text-destructive">
                {messages.exportError}
              </p>
            )}
            <details className="rounded-lg border px-3 py-2.5">
              <summary className="cursor-pointer text-sm font-medium">
                {messages.adjustColumns}
              </summary>
              <div className="mt-3 flex flex-col gap-2">
                {columns.map((position, index) => (
                  <div
                    key={index}
                    className="flex flex-wrap items-center gap-2"
                  >
                    <label className="flex min-w-0 flex-1 basis-36 items-center gap-2 text-sm">
                      {messages.divider.replace("{number}", String(index + 1))}
                      <input
                        type="range"
                        dir="ltr"
                        step="any"
                        min={
                          (columns[index - 1] ?? area.x) + area.width * 0.001
                        }
                        max={
                          (columns[index + 1] ?? area.x + area.width) -
                          area.width * 0.001
                        }
                        value={position}
                        onChange={(event) =>
                          onColumns(
                            columns.map((column, i) =>
                              i === index
                                ? event.currentTarget.valueAsNumber
                                : column
                            )
                          )
                        }
                        className="min-w-12 flex-1 accent-primary"
                      />
                    </label>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      className="max-sm:size-10"
                      aria-label={messages.removeDivider.replace(
                        "{number}",
                        String(index + 1)
                      )}
                      onClick={() =>
                        onColumns(columns.filter((_, i) => i !== index))
                      }
                    >
                      <Trash2 aria-hidden="true" />
                    </Button>
                  </div>
                ))}
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => onColumns(insertDivider(columns, area))}
                  >
                    <Plus data-icon="inline-start" aria-hidden="true" />
                    {messages.addDivider}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => onColumns(undefined)}
                  >
                    {messages.resetColumns}
                  </Button>
                </div>
              </div>
            </details>
          </>
        ) : (
          <p role="status" className="text-sm text-muted-foreground">
            {noText
              ? messages.noText
              : area
                ? messages.noCells
                : messages.previewHint}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
