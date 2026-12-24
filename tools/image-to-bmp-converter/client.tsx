import { useEffect, useEffectEvent, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Eraser, ImageIcon } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Depth } from "./core/bmp"
import type { Request, Reply } from "./worker"
import type english from "./messages/en.json"
export type Messages = typeof english

const button = "h-auto min-h-11 max-w-full whitespace-normal"
export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [source, setSource] = useState<File | "sample" | null>(null)
  const [depth, setDepth] = useState<Depth>(24)
  const [threshold, setThreshold] = useState(128)
  const [reply, setReply] = useState<Reply | null>(null)
  const root = useRef<HTMLDivElement>(null)
  const { run, cancel } = useWorkerTask<Request, Reply>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  const result = typeof reply === "object" ? reply : null
  const url = useObjectUrl(result?.blob ?? null)
  const name = source === "sample" ? m.sampleName : source?.name
  const start = useEffectEvent(() => {
    run(
      { file: source instanceof File ? source : undefined, depth, threshold },
      setReply,
      () => setReply("saveError")
    )
  })
  useEffect(() => {
    if (!source) return
    const timer = window.setTimeout(start, 120)
    return () => {
      window.clearTimeout(timer)
      cancel()
    }
  }, [source, depth, threshold, cancel])
  function reset() {
    cancel()
    setReply(null)
  }
  function open(file: File | "sample") {
    if (source === file) return
    reset()
    setSource(file)
  }
  const paste = useEffectEvent((event: ClipboardEvent) => {
    if (
      event.target instanceof HTMLElement &&
      (event.target.isContentEditable ||
        event.target.closest("input, textarea"))
    )
      return
    const file = event.clipboardData?.files[0]
    if (!event.defaultPrevented && file?.type.startsWith("image/")) {
      event.preventDefault()
      open(file)
    }
  })
  useEffect(() => {
    document.addEventListener("paste", paste)
    return () => document.removeEventListener("paste", paste)
  }, [])
  return (
    <div
      ref={root}
      className="grid min-w-0 grid-cols-1 gap-4 [overflow-wrap:anywhere]"
    >
      <FileDropPicker
        name={name ?? ""}
        compactName
        labels={m}
        icon={ImageIcon}
        accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp"
        formats="PNG · JPEG · WebP · ≤ 64 MiB · ≤ 16 MP · ≤ 8192 × 8192 px"
        onFile={open}
        example={{ label: m.example, onClick: () => open("sample") }}
      />
      <div className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid min-w-0 gap-4 sm:grid-cols-2">
          <label className="grid min-w-0 content-start gap-2 text-sm font-medium">
            {m.depth}
            <select
              value={depth}
              className="h-11 min-w-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
              onChange={(e) => {
                reset()
                setDepth(Number(e.target.value) as Depth)
              }}
            >
              <option value="24">{m.color}</option>
              <option value="8">{m.gray}</option>
              <option value="1">{m.mono}</option>
            </select>
          </label>
          {depth === 1 ? (
            <div>
              <label className="grid gap-2 text-sm font-medium">
                <span>
                  {m.threshold} · {threshold}
                </span>
                <input
                  type="range"
                  min="1"
                  max="255"
                  value={threshold}
                  dir="ltr"
                  className="h-11 w-full"
                  aria-label={m.threshold}
                  onChange={(e) => {
                    reset()
                    setThreshold(e.target.valueAsNumber)
                  }}
                />
              </label>
              <p className="text-sm text-muted-foreground">{m.hint}</p>
            </div>
          ) : (
            <p className="self-center text-sm text-muted-foreground">
              {m.background}
            </p>
          )}
        </div>
        {source && (
          <>
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
              <div role="status" className="text-sm tabular-nums">
                {result ? (
                  <bdi dir="ltr">
                    {result.width} × {result.height} px ·{" "}
                    {result.blob.size.toLocaleString(lang)} B
                  </bdi>
                ) : reply === null ? (
                  m.processing
                ) : null}
              </div>
              <div className="flex max-w-full flex-wrap gap-2">
                <Button
                  variant="outline"
                  className={button}
                  onClick={() => {
                    reset()
                    setSource(null)
                    root.current!.querySelector("button")!.focus()
                  }}
                >
                  <Eraser />
                  {m.clear}
                </Button>
                {result && url ? (
                  <Button asChild className={button}>
                    <a
                      href={url}
                      download={
                        ((name ?? "").replace(/\.[^.]+$/, "") || "image") +
                        ".bmp"
                      }
                    >
                      <Download />
                      {m.download}
                    </a>
                  </Button>
                ) : (
                  <Button className={button} disabled>
                    <Download />
                    {m.download}
                  </Button>
                )}
              </div>
            </div>
            {typeof reply === "string" ? (
              <p role="alert" className="text-sm text-destructive">
                {m[reply]}
              </p>
            ) : (
              <div className="flex h-[clamp(10rem,50vw,50svh)] items-center justify-center overflow-hidden rounded-lg border bg-muted">
                {result && url && (
                  <img
                    src={url}
                    alt={m.preview}
                    className="block h-auto max-h-full max-w-full object-contain"
                  />
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
