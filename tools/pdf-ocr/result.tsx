import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { BadgeCheck, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import type { Result } from "./convert"
import type English from "./messages/en.json"

export type DownloadResult = Exclude<
  Result,
  { status: "invalidPdf" | "encryptedPdf" }
>

export function OcrResult({
  file,
  result,
  downloadUrl,
  messages: m,
}: {
  file: File
  result: DownloadResult
  downloadUrl: string
  messages: typeof English
}) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          {result.status === "ready" && (
            <BadgeCheck
              className="mt-0.5 size-5 shrink-0 text-primary"
              aria-hidden="true"
            />
          )}
          <div className="space-y-1">
            <p className="font-medium">{m[result.status]}</p>
            {result.status === "ready" && (
              <p className="text-sm text-muted-foreground">
                {m.readyHint} {result.skippedPages && m.skippedHint}
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-wrap gap-2 sm:justify-end">
          <Button
            asChild
            className="h-auto min-h-10 w-full max-w-full py-2 whitespace-normal sm:w-auto sm:shrink-0"
          >
            <a
              href={downloadUrl}
              download={
                result.status === "ready"
                  ? `${file.name.replace(/\.pdf$/i, "")}-searchable.pdf`
                  : file.name
              }
            >
              <Download aria-hidden="true" />
              {result.status === "ready" ? m.download : m.downloadOriginal}
            </a>
          </Button>
          {"text" in result && result.text && (
            <>
              <ToolCopyButton
                value={result.text}
                copyLabel={m.copyText}
                copiedLabel={m.copiedText}
                failedLabel={m.copyTextFailed}
              />
              <Button
                variant="outline"
                type="button"
                onClick={() =>
                  downloadBlob(
                    new Blob([result.text], {
                      type: "text/plain;charset=utf-8",
                    }),
                    file.name.replace(/\.pdf$/i, "") + ".txt"
                  )
                }
              >
                <Download data-icon="inline-start" aria-hidden="true" />
                {m.downloadTxt}
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
