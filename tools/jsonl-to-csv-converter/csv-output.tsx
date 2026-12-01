import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Table2 } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import type { ConversionResult, Delimiter } from "./core/convert"
import type Messages from "./messages/en.json"

const previewLimit = 32_000

export function CsvOutput({
  messages: m,
  format,
  result,
  busy,
  filename,
  delimiter,
}: {
  messages: typeof Messages
  format: Intl.NumberFormat
  result: Extract<ConversionResult, { kind: "success" }> | null
  busy: boolean
  filename: string
  delimiter: Delimiter
}) {
  const summary = result
    ? m.summary
        .replace("{rows}", format.format(result.rows))
        .replace("{columns}", format.format(result.columns))
    : ""
  const tabSeparated = delimiter === "\t"
  const formatName = tabSeparated ? "TSV" : "CSV"
  const outputName =
    (filename.replace(/\.[^.]+$/, "") || "converted") +
    (tabSeparated ? ".tsv" : ".csv")
  const contentType = tabSeparated ? "text/tab-separated-values" : "text/csv"
  const outputLabel = m.output.replace("{format}", formatName)

  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Table2 className="size-4 shrink-0" aria-hidden="true" />
          <h2>{outputLabel}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="grid min-w-0 gap-3">
        <div
          role="status"
          className={
            result
              ? "flex min-h-7 items-center text-sm text-muted-foreground"
              : "grid min-h-40 place-items-center rounded-lg border border-dashed border-input p-4 text-center text-sm text-muted-foreground lg:mt-10 lg:min-h-56"
          }
        >
          {busy
            ? m.working
            : result
              ? summary
              : m.empty.replace("{format}", formatName)}
        </div>
        {result && (
          <>
            <Textarea
              aria-label={outputLabel}
              readOnly
              value={result.csv.slice(0, previewLimit)}
              dir="ltr"
              wrap="off"
              className="h-40 resize-y font-mono leading-6 lg:h-56"
            />
            {result.csv.length > previewLimit && (
              <p className="text-sm text-muted-foreground">
                {m.preview
                  .replace("{characters}", format.format(previewLimit))
                  .replace("{format}", formatName)}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              <ToolCopyButton
                value={result.csv}
                copyLabel={m.copy.replace("{format}", formatName)}
                copiedLabel={m.copied}
                failedLabel={m.copyFailed}
              />
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() =>
                  downloadBlob(
                    new Blob([result.csv], {
                      type: contentType + ";charset=utf-8",
                    }),
                    outputName
                  )
                }
              >
                <Download data-icon="inline-start" aria-hidden="true" />
                {m.download.replace("{format}", formatName)}
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
