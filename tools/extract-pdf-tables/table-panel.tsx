import type { PDFDocumentProxy } from "pdfjs-dist"
import { TableOutput } from "./table-output"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Plus, Trash2 } from "@workspace/ui/icons"
import { insertDivider } from "./core/table"
import type { Area, Messages } from "./types"

export function TablePanel({
  rows,
  area,
  columns,
  noText,
  pdf,
  fileName,
  page,
  messages,
  onColumns,
}: {
  rows: string[][]
  area: Area | undefined
  columns: number[]
  noText: boolean
  pdf: PDFDocumentProxy
  fileName: string
  page: number
  messages: Messages
  onColumns: (columns: number[] | undefined) => void
}) {
  return (
    <Card className="min-w-0 gap-4 py-4">
      <CardHeader className="px-4">
        <CardTitle>{messages.tablePreview}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 px-4">
        {area && rows.length ? (
          <>
            <TableOutput
              key={page}
              pdf={pdf}
              fileName={fileName}
              page={page}
              area={area}
              rows={rows}
              columns={columns}
              messages={messages}
            />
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
