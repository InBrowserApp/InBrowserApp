import { useLayoutEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { canvasBlob } from "@workspace/raster-image/browser-canvas"
import { caption, sizes, type Size } from "./core/caption"
import type { Messages, Photo } from "./client"

export default function Editor({
  image,
  m,
  lang,
}: {
  image: Photo
  m: Messages
  lang: string
}) {
  const { source, sample } = image
  const canvas = useRef<HTMLCanvasElement>(null)
  const first = useRef<HTMLTextAreaElement>(null)
  const last = useRef<HTMLTextAreaElement>(null)
  const [top, setTop] = useState(sample ? m.sampleTop : "")
  const [bottom, setBottom] = useState(sample ? m.sampleBottom : "")
  const [size, setSize] = useState<Size>("medium")
  const [yellow, setYellow] = useState(false)
  const [problem, setProblem] = useState<
    "tooLong" | "saveError" | "failed" | null
  >(null)
  const [saving, setSaving] = useState(false)
  const empty = !top.trim() && !bottom.trim()
  useLayoutEffect(() => {
    const ctx = canvas.current!.getContext("2d")
    if (!ctx) {
      setProblem("failed")
      return
    }
    ctx.clearRect(0, 0, source.width, source.height)
    ctx.drawImage(source.image, 0, 0)
    ctx.direction = getComputedStyle(first.current!)
      .direction as CanvasDirection
    const a = caption(ctx, top.trim(), true, size, yellow)
    ctx.direction = getComputedStyle(last.current!).direction as CanvasDirection
    const b = caption(ctx, bottom.trim(), false, size, yellow)
    setProblem(a && b ? null : "tooLong")
  }, [top, bottom, source, size, yellow])
  async function download() {
    setSaving(true)
    try {
      const blob = await canvasBlob(canvas.current!, "image/png", 1)
      if (!blob) throw new Error("PNG unavailable")
      if (canvas.current) {
        downloadBlob(blob, "meme.png")
        setProblem(null)
      }
    } catch {
      setProblem("saveError")
    } finally {
      setSaving(false)
    }
  }
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <fieldset
        disabled={saving}
        className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
      >
        {(["top", "bottom"] as const).map((k) => (
          <label key={k} className="grid gap-1.5 text-sm font-medium">
            {m[k]}
            <Textarea
              ref={k === "top" ? first : last}
              dir="auto"
              rows={2}
              className="field-sizing-fixed max-h-44 min-h-16 resize-y font-normal md:text-base"
              value={k === "top" ? top : bottom}
              onChange={(e) =>
                (k === "top" ? setTop : setBottom)(e.target.value)
              }
            />
          </label>
        ))}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {problem === "tooLong" ? (
            <p role="alert" className="text-sm text-destructive">
              {m.tooLong}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">{m.hint}</p>
          )}
          <Button
            variant="ghost"
            size="sm"
            disabled={!top && !bottom}
            onClick={() => {
              setTop("")
              setBottom("")
              first.current!.focus()
            }}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
        <div
          role="group"
          aria-label={m.size}
          className="grid grid-cols-3 gap-1.5"
        >
          {(Object.keys(sizes) as Size[]).map((k) => (
            <Button
              key={k}
              variant={size === k ? "default" : "outline"}
              aria-pressed={size === k}
              className="h-auto min-h-11 min-w-0 px-1 whitespace-normal"
              onClick={() => setSize(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        <label className="flex min-h-9 items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            className="size-5 accent-primary"
            checked={yellow}
            onChange={(e) => setYellow(e.target.checked)}
          />
          {m.yellow}
        </label>
      </fieldset>
      <div className="grid min-w-0 gap-3">
        <div className="grid place-items-center overflow-hidden rounded-xl border bg-muted">
          <canvas
            role="img"
            aria-label={m.preview}
            width={source.width}
            height={source.height}
            className="block max-h-[60vh] max-w-full object-contain"
            ref={canvas}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <bdi className="text-sm text-muted-foreground" dir="ltr">
            {source.width.toLocaleString(lang)} ×{" "}
            {source.height.toLocaleString(lang)} px
          </bdi>
          <Button
            className="h-auto min-h-11 whitespace-normal"
            disabled={
              empty || saving || problem === "tooLong" || problem === "failed"
            }
            onClick={download}
          >
            <Download />
            {saving ? m.saving : m.download}
          </Button>
        </div>
        {problem && problem !== "tooLong" && (
          <p role="alert" className="text-sm text-destructive">
            {m[problem]}
          </p>
        )}
      </div>
    </div>
  )
}
