import { useState } from "react"
import { ApngPreview } from "@workspace/ui/components/tool/apng-preview"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Download,
  FileCheck,
  Film,
  LoaderCircle,
  Minimize2,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { formatDecimalFileSize } from "@workspace/ui/lib/format-file-size"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { pngDownloadName } from "./filename"
import type { Messages } from "./messages"
import type { Action, Reply, Request } from "./worker"

type Result = { file: File; poster: Blob; compressed?: Blob | null }

export default function ApngCompressor({
  lang,
  checkerPath,
  messages: m,
}: {
  lang: string
  checkerPath: string
  messages: Messages
}) {
  const [result, setResult] = useState<Result>()
  const [pending, setPending] = useState<Action>()
  const [error, setError] = useState<Action>()
  const task = useWorkerTask<Request, Reply>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  const output = result?.compressed
  const working = pending === "compress"

  function run(file: File, action: Action) {
    setError(undefined)
    setPending(action)
    function fail() {
      setPending(undefined)
      setError(action)
    }
    task.run(
      { action, file },
      (reply) => {
        if (reply.kind === "failed") {
          fail()
          return
        }
        setPending(undefined)
        if (reply.kind === "inspected") {
          setResult({ file, poster: reply.poster })
        } else {
          setResult(
            (current) => current && { ...current, compressed: reply.blob }
          )
        }
      },
      fail
    )
  }

  const checkSticker = (
    <a
      href={checkerPath}
      className="inline-flex min-h-9 w-fit items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
    >
      <FileCheck className="size-4 shrink-0" aria-hidden="true" />
      {m.checkerLink}
    </a>
  )

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={result?.file.name ?? ""}
        compactName
        accept=".png,.apng,image/png,image/apng"
        formats=".png · .apng"
        icon={Film}
        labels={m}
        onFile={(next) => run(next, "inspect")}
      />
      {pending === "inspect" && (
        <p role="status" className="flex items-center gap-2 text-sm">
          <LoaderCircle
            className="size-4 motion-safe:animate-spin"
            aria-hidden="true"
          />
          {m.checking}
        </p>
      )}
      {error === "inspect" && (
        <p role="alert" className="text-sm text-destructive">
          {m.invalid}
        </p>
      )}
      {result ? (
        <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2">
          <ToolPanelCard className="h-fit">
            <ToolPanelCardContent className="gap-4">
              <div
                aria-live="polite"
                className="flex flex-wrap items-end gap-x-5 gap-y-2 rounded-md bg-muted/45 px-3 py-2.5 text-sm"
              >
                <dl className="flex flex-wrap gap-x-5 gap-y-2">
                  <div>
                    <dt className="text-muted-foreground">{m.originalSize}</dt>
                    <dd className="font-medium tabular-nums">
                      <bdi>{formatDecimalFileSize(result.file.size, lang)}</bdi>
                    </dd>
                  </div>
                  {output && (
                    <div>
                      <dt className="text-muted-foreground">{m.outputSize}</dt>
                      <dd className="font-medium tabular-nums">
                        <bdi>{formatDecimalFileSize(output.size, lang)}</bdi>
                      </dd>
                    </div>
                  )}
                </dl>
                {output && (
                  <p className="font-medium text-emerald-700 dark:text-emerald-400">
                    {m.savings.replace(
                      "{percent}",
                      new Intl.NumberFormat(lang, {
                        style: "percent",
                        maximumFractionDigits: 2,
                      }).format(1 - output.size / result.file.size)
                    )}
                  </p>
                )}
              </div>
              {output === null && (
                <p role="status" className="text-sm text-muted-foreground">
                  {m.noReduction}
                </p>
              )}
              {error === "compress" && (
                <p role="alert" className="text-sm text-destructive">
                  {m.failed}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                {output === undefined && (
                  <Button
                    type="button"
                    disabled={pending !== undefined}
                    className="min-h-11"
                    onClick={() => run(result.file, "compress")}
                  >
                    {working ? (
                      <LoaderCircle
                        className="motion-safe:animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <Minimize2 aria-hidden="true" />
                    )}
                    {working ? m.compressing : m.compress}
                  </Button>
                )}
                {working ? (
                  <Button
                    type="button"
                    variant="outline"
                    className="min-h-11"
                    onClick={() => {
                      task.cancel()
                      setPending(undefined)
                    }}
                  >
                    {m.cancel}
                  </Button>
                ) : (
                  <Button
                    type="button"
                    variant={output === undefined ? "outline" : "default"}
                    className="min-h-11"
                    onClick={() =>
                      downloadBlob(
                        output ?? result.file,
                        pngDownloadName(result.file.name, Boolean(output))
                      )
                    }
                  >
                    <Download aria-hidden="true" />
                    {output ? m.download : m.downloadCopy}
                  </Button>
                )}
              </div>
              {checkSticker}
            </ToolPanelCardContent>
          </ToolPanelCard>
          <ApngPreview
            animation={output ?? result.file}
            poster={result.poster}
            labels={m}
          />
        </div>
      ) : (
        checkSticker
      )}
    </div>
  )
}
