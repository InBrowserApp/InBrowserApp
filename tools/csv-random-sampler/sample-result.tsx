import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import type { Sample } from "./core/sample"
import type messagesCatalog from "./messages/en.json"

export default function SampleResult({
  busy,
  id,
  messages,
  number,
  result,
}: {
  busy: boolean
  id: string
  messages: typeof messagesCatalog
  number: Intl.NumberFormat
  result: Sample | null
}) {
  return (
    <section
      aria-labelledby={id}
      className="grid min-w-0 gap-3 rounded-xl border bg-muted/40 p-4 sm:p-6"
    >
      <h2 id={id} className="font-medium">
        {messages.result}
      </h2>
      <p
        role="status"
        className={
          result ? "text-sm font-medium" : "text-sm text-muted-foreground"
        }
      >
        {result
          ? messages.summary
              .replace("{selected}", number.format(result.selected))
              .replace("{total}", number.format(result.total))
          : busy
            ? messages.sampling
            : messages.empty}
      </p>
      {result && (
        <>
          <Textarea
            aria-label={messages.preview}
            dir="ltr"
            readOnly
            wrap="off"
            value={result.preview}
            className="field-sizing-fixed h-32 resize-y bg-background font-mono sm:h-36"
          />
          {result.preview !== result.csv && (
            <p className="text-sm text-muted-foreground">
              {messages.previewLimited}
            </p>
          )}
          <p className="text-sm text-muted-foreground">
            {messages.seedUsed}{" "}
            <bdi className="font-mono [overflow-wrap:anywhere] text-foreground select-all">
              {result.seed}
            </bdi>
          </p>
          <div className="flex flex-wrap gap-2">
            <ToolCopyButton
              value={result.csv}
              copyLabel={messages.copy}
              copiedLabel={messages.copied}
              failedLabel={messages.copyFailed}
              className="min-h-10 max-w-full whitespace-normal"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="min-h-10 max-w-full whitespace-normal"
              onClick={() => {
                const tabSeparated = result.delimiter === "\t"
                const mime = tabSeparated
                  ? "text/tab-separated-values"
                  : "text/csv"
                downloadBlob(
                  new Blob([result.csv], { type: mime + ";charset=utf-8" }),
                  tabSeparated ? "sample.tsv" : "sample.csv"
                )
              }}
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              {messages.download}
            </Button>
          </div>
        </>
      )}
    </section>
  )
}
