import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Database, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { ConversionResult } from "./core/convert"
import type Messages from "./messages/en.json"

const previewLimit = 32_000

export function SqlOutput({
  messages: m,
  format,
  result,
  busy,
  filename,
}: {
  messages: typeof Messages
  format: Intl.NumberFormat
  result: Extract<ConversionResult, { kind: "success" }> | null
  busy: boolean
  filename: string
}) {
  const summary = result
    ? m.summary
        .replace("{rows}", format.format(result.rows))
        .replace("{columns}", format.format(result.columns))
    : ""

  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="size-4 shrink-0" aria-hidden="true" />
          <h2>{m.output}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="grid min-w-0 gap-3">
        <div
          role="status"
          className={
            result
              ? "flex min-h-7 items-center text-sm text-muted-foreground"
              : "grid min-h-36 place-items-center rounded-lg border border-dashed border-input p-4 text-center text-sm text-muted-foreground lg:min-h-56"
          }
        >
          {busy ? m.working : result ? summary : m.emptyOutput}
        </div>
        {result && (
          <>
            <Textarea
              aria-label={m.output}
              readOnly
              value={result.sql.slice(0, previewLimit)}
              dir="ltr"
              className="h-44 resize-y font-mono leading-6 lg:h-60"
            />
            {result.sql.length > previewLimit && (
              <p className="text-sm text-muted-foreground">{m.preview}</p>
            )}
            <div className="flex flex-wrap gap-2">
              <ToolCopyButton
                value={result.sql}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.copyFailed}
              />
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() =>
                  downloadBlob(
                    new Blob([result.sql], {
                      type: "application/sql;charset=utf-8",
                    }),
                    (filename.replace(/\.[^.]+$/, "") || "insert") + ".sql"
                  )
                }
              >
                <Download data-icon="inline-start" aria-hidden="true" />
                {m.download}
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
