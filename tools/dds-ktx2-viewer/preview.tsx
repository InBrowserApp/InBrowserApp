import { useEffect, useRef, useState } from "react"
import type { ReactNode } from "react"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@workspace/ui/components/ui/toggle-group"
import { TextureError } from "./header"
import type { TextureHeader } from "./header"
import { createTexturePreview } from "./render"
import type { Messages } from "./types"

type Outcome = { header: TextureHeader } | { reason: TextureError["reason"] }
type Mode = "color" | "alpha"

export default function Preview({
  file,
  lang,
  messages: m,
  loading,
  onReady,
}: {
  file: File
  lang: string
  messages: Messages
  loading: ReactNode
  onReady: (file: File | null) => void
}) {
  const [outcome, setOutcome] = useState<Outcome>()
  const [mode, setMode] = useState<Mode>("color")
  const stage = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const preview = useRef<ReturnType<typeof createTexturePreview> | null>(null)
  const header = outcome && "header" in outcome ? outcome.header : undefined

  // A new canvas lets WebGL release the previous file and its GPU context.
  useEffect(() => {
    let live = true
    let player: ReturnType<typeof createTexturePreview> | undefined
    void Promise.resolve()
      .then(async () => {
        if (!live) return
        player = createTexturePreview(canvas.current!)
        preview.current = player
        const info = await player.open(file)
        if (live && info) {
          setOutcome({ header: info })
          onReady(file)
        }
      })
      .catch((error: unknown) => {
        if (!live) return
        setOutcome({
          reason: error instanceof TextureError ? error.reason : "invalid",
        })
      })
    return () => {
      live = false
      preview.current = null
      player?.dispose()
    }
  }, [file, onReady])

  useEffect(() => {
    if (!header) return
    const view = stage.current!
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return
      const { width, height } = entry.contentRect
      const scale = Math.min(width / header.width, height / header.height)
      if (scale <= 0) return
      preview.current?.draw(
        Math.max(1, Math.floor(header.width * scale)),
        Math.max(1, Math.floor(header.height * scale)),
        mode === "alpha"
      )
    })
    observer.observe(view)
    return () => observer.disconnect()
  }, [header, mode])

  const error = outcome && "reason" in outcome ? m[outcome.reason] : undefined
  const number = new Intl.NumberFormat(lang)

  return (
    <>
      {!outcome && loading}
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {header && (
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b px-3 py-2">
          <p className="flex flex-wrap items-center gap-x-3 text-sm tabular-nums">
            <bdi className="font-medium">
              {m.dimensions
                .replace("{width}", number.format(header.width))
                .replace("{height}", number.format(header.height))}
            </bdi>
            <bdi className="text-muted-foreground">
              {header.format} · {header.encoding}
            </bdi>
          </p>
          <ToggleGroup
            type="single"
            value={mode}
            onValueChange={(value) => {
              if (value === "color" || value === "alpha") setMode(value)
            }}
            size="sm"
            variant="outline"
            dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
            aria-label={m.view}
          >
            <ToggleGroupItem value="color">{m.color}</ToggleGroupItem>
            <ToggleGroupItem value="alpha">{m.alpha}</ToggleGroupItem>
          </ToggleGroup>
        </div>
      )}
      <div
        ref={stage}
        className={
          header
            ? "flex min-h-0 min-w-0 flex-1 items-center justify-center overflow-hidden bg-muted/30 p-3 sm:p-4"
            : "hidden"
        }
      >
        <canvas
          ref={canvas}
          role="img"
          aria-label={mode === "alpha" ? m.alpha : m.color}
          className="bg-[repeating-conic-gradient(#d1d5db_0%_25%,#f3f4f6_0%_50%)] bg-size-[16px_16px]"
        />
      </div>
      {header && (
        <div className="grid shrink-0 border-t px-3 py-2 text-sm text-muted-foreground">
          <p
            className="col-start-1 row-start-1 aria-hidden:invisible"
            aria-hidden={mode !== "color"}
          >
            {m.colorLegend}
          </p>
          <p
            className="col-start-1 row-start-1 aria-hidden:invisible"
            aria-hidden={mode !== "alpha"}
          >
            {m.alphaLegend}
          </p>
        </div>
      )}
    </>
  )
}
