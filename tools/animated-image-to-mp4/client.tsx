import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Download, Film, Video } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { fileSizeFormatter } from "@workspace/ui/lib/format-file-size"
import type { Messages } from "./types"
import type { Info, Request, Reply, Settings } from "./convert"

type Result = Extract<Reply, { kind: "done" }>
type ErrorLabel = Extract<Reply, { kind: "error" }>["message"]
const action = "h-auto min-h-11 whitespace-normal sm:min-h-10"
const formats = { gif: "GIF", webp: "WebP", apng: "APNG" }
const defaults = { background: "#ffffff", plays: 1 }

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [selection, setSelection] = useState<{ file: File; info: Info }>()
  const [settings, setSettings] = useState<Settings>(defaults)
  const [result, setResult] = useState<Result>()
  const [error, setError] = useState<ErrorLabel>()
  const [work, setWork] = useState<"opening" | number>()
  const active = useRef<Worker | null>(null)
  const poster = useObjectUrl(selection?.info.poster ?? null)
  const video = useObjectUrl(result?.video ?? null)
  const busy = work !== undefined
  const info = selection?.info

  function stop() {
    active.current?.terminate()
    active.current = null
  }
  useEffect(() => stop, [])

  function start(request: Request) {
    stop()
    setError(undefined)
    setResult(undefined)
    setWork(request.settings ? 0 : "opening")
    function fail(label: ErrorLabel) {
      stop()
      setError(label)
      setWork(undefined)
    }
    try {
      const worker = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
      active.current = worker
      worker.onerror = worker.onmessageerror = () => {
        if (active.current === worker) fail("failed")
      }
      worker.onmessage = ({ data }: MessageEvent<Reply>) => {
        if (active.current !== worker) return
        if (data.kind === "progress") {
          setWork(data.value)
          return
        }
        if (data.kind === "error") {
          fail(data.message)
          return
        }
        stop()
        setWork(undefined)
        if (data.kind === "info") {
          setSelection({ file: request.file, info: data })
          setSettings(defaults)
        } else setResult(data)
      }
      worker.postMessage(request)
    } catch {
      fail("unsupported")
    }
  }
  function change(next: Partial<Settings>) {
    setSettings({ ...settings, ...next })
    setResult(undefined)
    setError(undefined)
  }
  const cancel = (
    <Button
      variant="outline"
      className={action}
      onClick={() => {
        stop()
        setWork(undefined)
      }}
    >
      {m.cancel}
    </Button>
  )

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        icon={Film}
        name={selection?.file.name ?? ""}
        formats="GIF · WebP · APNG"
        accept=".gif,.png,.apng,.webp,image/gif,image/webp,image/apng,image/png"
        labels={{
          chooseFile: m.choose,
          changeFile: m.change,
          dropHint: m.drop,
          privacy: m.local,
        }}
        onFile={(file) => start({ file })}
      />
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {m[error]}
        </p>
      )}
      {work === "opening" ? (
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <p role="status">{m.opening}</p>
          {cancel}
        </div>
      ) : (
        selection &&
        info && (
          <div className="grid min-w-0 items-start gap-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <Card className="min-w-0">
              <CardContent className="grid gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-semibold">
                    {result ? m.result : m.source}
                  </h2>
                  <span dir="ltr" className="text-sm text-muted-foreground">
                    {result ? "MP4" : formats[info.format]} ·{" "}
                    {result?.width ?? info.width} ×{" "}
                    {result?.height ?? info.height}
                  </span>
                </div>
                <div className="grid place-items-center overflow-hidden rounded-lg border bg-muted/20">
                  {result && video ? (
                    /* oxlint-disable-next-line jsx-a11y/media-has-caption -- The converted animation has no audio. */
                    <video
                      className="max-h-96 w-full object-contain"
                      src={video}
                      muted
                      playsInline
                      controls
                      aria-label={m.result}
                    />
                  ) : (
                    poster && (
                      <img
                        className="max-h-96 w-full object-contain"
                        style={{
                          backgroundColor: settings.background,
                          maxWidth: (384 * info.width) / info.height,
                        }}
                        src={poster}
                        alt={m.source}
                      />
                    )
                  )}
                </div>
                <p role="status" className="text-sm text-muted-foreground">
                  {result ? (
                    <>
                      {new Intl.NumberFormat(lang, {
                        style: "unit",
                        unit: "second",
                        maximumFractionDigits: 3,
                      }).format(result.duration)}{" "}
                      · {fileSizeFormatter(lang)(result.video.size)}
                    </>
                  ) : (
                    m.frames.replace(
                      "{count}",
                      new Intl.NumberFormat(lang).format(info.count)
                    )
                  )}
                </p>
              </CardContent>
            </Card>
            <Card className="min-w-0">
              <CardContent className="grid gap-5">
                <div className="grid gap-2">
                  <label className="flex flex-wrap items-center justify-between gap-2 text-sm font-medium">
                    {m.plays}
                    <select
                      className="h-10 rounded-md border bg-background px-3 text-sm"
                      value={settings.plays}
                      disabled={busy}
                      onChange={(e) =>
                        change({ plays: Number(e.currentTarget.value) })
                      }
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                        <option key={n} value={n}>
                          {new Intl.NumberFormat(lang).format(n)}×
                        </option>
                      ))}
                    </select>
                  </label>
                  <p className="text-sm text-muted-foreground">{m.playsHint}</p>
                </div>
                <div className="grid gap-2">
                  <label className="flex flex-wrap items-center justify-between gap-2 text-sm font-medium">
                    {m.background}
                    <input
                      className="h-10 w-16 cursor-pointer rounded-md border bg-background p-1"
                      type="color"
                      value={settings.background}
                      disabled={busy}
                      onChange={(e) =>
                        change({ background: e.currentTarget.value })
                      }
                    />
                  </label>
                  <p className="text-sm text-muted-foreground">
                    {m.backgroundHint}
                  </p>
                </div>
                {typeof work === "number" ? (
                  <div className="grid gap-2 text-sm">
                    <p role="status">{m.working}</p>
                    <progress
                      className="w-full"
                      value={work}
                      max={100}
                      aria-label={m.working}
                    />
                    {cancel}
                  </div>
                ) : result ? (
                  <Button
                    className={action}
                    onClick={() =>
                      downloadBlob(
                        result.video,
                        fitDownloadName(
                          (selection.file.name.replace(/\.[^.]+$/, "") ||
                            "animation") + ".mp4"
                        )
                      )
                    }
                  >
                    <Download aria-hidden="true" />
                    {m.download}
                  </Button>
                ) : (
                  <Button
                    className={action}
                    onClick={() => start({ file: selection.file, settings })}
                  >
                    <Video aria-hidden="true" />
                    {m.convert}
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        )
      )}
    </div>
  )
}
