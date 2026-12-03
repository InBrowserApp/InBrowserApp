import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Download,
  Film,
  LoaderCircle,
  Minimize2,
  Play,
  Square,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import type { Inspection } from "./core/inspection"
import { pngDownloadName } from "./core/sticker"
import type { Messages } from "./messages"
import { formatSize, StickerCheck } from "./sticker-check"
import type { Action, Reply, Request } from "./worker"

type Result = { file: File; info: Inspection; compressed?: Blob | null }

export default function ApngCompressor({
  lang,
  guide,
  messages: m,
}: {
  lang: string
  guide: string
  messages: Messages
}) {
  const [result, setResult] = useState<Result | null>(null)
  const [pending, setPending] = useState<Action | null>(null)
  const [error, setError] = useState<Action | null>(null)
  const [playing, setPlaying] = useState(false)
  const active = useRef<Worker | null>(null)

  const file = result?.file ?? null
  const output = result?.compressed
  const poster = useObjectUrl(result?.info.poster ?? null)
  const animation = useObjectUrl(playing ? (output ?? file) : null)
  const downloadName = file ? pngDownloadName(file.name, Boolean(output)) : ""

  function stop() {
    active.current?.terminate()
    active.current = null
  }

  useEffect(() => () => active.current?.terminate(), [])

  function run(next: File, action: Action) {
    stop()
    setError(null)
    setPending(action)
    const finish = (reply: Reply) => {
      stop()
      setPending(null)
      if (reply.kind === "inspected") {
        setPlaying(false)
        setResult({ file: next, info: reply.info })
      } else if (reply.kind === "compressed") {
        setResult(
          (current) => current && { ...current, compressed: reply.blob }
        )
      } else {
        setError(action)
      }
    }

    try {
      const worker = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
      active.current = worker
      function receive(reply: Reply) {
        if (active.current === worker) finish(reply)
      }
      worker.onmessage = ({ data }: MessageEvent<Reply>) => receive(data)
      worker.onerror = () => receive({ kind: "failed" })
      worker.postMessage({ file: next, action } satisfies Request)
    } catch {
      finish({ kind: "failed" })
    }
  }

  const working = pending === "compress"
  const preview = animation ?? poster

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={file?.name ?? ""}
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
      {result && (
        <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <ToolPanelCard>
            <ToolPanelCardContent className="gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-semibold">{m.preview}</h2>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="min-h-10"
                  onClick={() => setPlaying(!playing)}
                >
                  {playing ? (
                    <Square aria-hidden="true" />
                  ) : (
                    <Play aria-hidden="true" />
                  )}
                  {playing ? m.showFirstFrame : m.play}
                </Button>
              </div>
              <div className="grid h-56 place-items-center overflow-hidden rounded-md border bg-[repeating-conic-gradient(var(--muted)_0%_25%,var(--background)_0%_50%)] bg-size-[20px_20px] p-3 sm:h-68">
                {preview && (
                  <img
                    src={preview}
                    alt={m.preview}
                    className="max-h-full max-w-full object-contain"
                  />
                )}
              </div>
              <div
                aria-live="polite"
                className="flex flex-wrap items-end gap-x-5 gap-y-2 rounded-md bg-muted/45 px-3 py-2.5 text-sm"
              >
                <dl className="flex flex-wrap gap-x-5 gap-y-2">
                  <div>
                    <dt className="text-muted-foreground">{m.originalSize}</dt>
                    <dd className="font-medium tabular-nums">
                      <bdi>{formatSize(result.file.size, lang)}</bdi>
                    </dd>
                  </div>
                  {output && (
                    <div>
                      <dt className="text-muted-foreground">{m.outputSize}</dt>
                      <dd className="font-medium tabular-nums">
                        <bdi>{formatSize(output.size, lang)}</bdi>
                      </dd>
                    </div>
                  )}
                </dl>
                {output && (
                  <p className="self-end font-medium text-emerald-700 dark:text-emerald-400">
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
                    disabled={pending !== null}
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
                      stop()
                      setPending(null)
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
                      downloadBlob(output ?? result.file, downloadName)
                    }
                  >
                    <Download aria-hidden="true" />
                    {output ? m.download : m.downloadCopy}
                  </Button>
                )}
              </div>
            </ToolPanelCardContent>
          </ToolPanelCard>
          <StickerCheck
            info={result.info}
            bytes={output?.size ?? result.file.size}
            name={output === undefined ? result.file.name : downloadName}
            lang={lang}
            guide={guide}
            messages={m}
          />
        </div>
      )}
    </div>
  )
}
