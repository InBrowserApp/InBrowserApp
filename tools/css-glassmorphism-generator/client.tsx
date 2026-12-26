import { useState, useRef, useId, useEffect } from "react"
import { loadStillPhotoSource } from "@workspace/raster-image/browser-canvas"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { ImageIcon, RotateCcw, Layers } from "@workspace/ui/icons"
import { initial, controls, styles } from "./core/glass"
import type english from "./messages/en.json"
import "./preview.css"

export type Messages = typeof english

const buttonClass = "h-auto min-h-10 max-w-full whitespace-normal"

export default function CssGlassmorphismGenerator({
  messages: m,
}: {
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [settings, set] = useState(initial)
  const [solid, compare] = useState(false)
  const [photo, showPhoto] = useState(false)
  const [status, setStatus] = useState<"loading" | "error" | null>(null)
  const picker = useRef<HTMLInputElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const id = useId()
  const { base, css } = styles(settings)
  function update(next: typeof initial) {
    set(next)
    compare(false)
  }
  async function choose(file: File) {
    setStatus("loading")
    try {
      const source = await loadStillPhotoSource(
        file,
        undefined,
        ({ width, height }) => width * height <= 50000000
      )
      try {
        const target = canvas.current!
        const ratio = Math.min(1, 1400 / Math.max(source.width, source.height))
        target.width = Math.max(1, Math.round(source.width * ratio))
        target.height = Math.max(1, Math.round(source.height * ratio))
        target
          .getContext("2d")!
          .drawImage(source.image, 0, 0, target.width, target.height)
        showPhoto(true)
        setStatus(null)
      } finally {
        source.cleanup?.()
      }
    } catch {
      setStatus("error")
    }
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <section className="contents md:grid md:min-w-0 md:gap-3 md:rounded-xl md:border md:bg-card md:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.preview}</h2>
          <div className="flex flex-wrap gap-2">
            <input
              hidden
              type="file"
              ref={picker}
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => {
                const file = e.target.files?.[0]
                e.target.value = ""
                if (file) void choose(file)
              }}
            />
            <Button
              variant="outline"
              size="sm"
              className={buttonClass}
              disabled={status === "loading"}
              onClick={() => picker.current?.click()}
            >
              <ImageIcon />
              {status === "loading" ? m.loading : m.choose}
            </Button>
            {photo && (
              <Button
                variant="ghost"
                size="sm"
                className={buttonClass}
                disabled={status === "loading"}
                onClick={() => {
                  showPhoto(false)
                  setStatus(null)
                }}
              >
                {m.sample}
              </Button>
            )}
          </div>
          {status === "error" && (
            <p role="alert" className="w-full text-sm text-destructive">
              {m.error}
            </p>
          )}
        </div>
        <div className="top-0 z-10 grid min-w-0 gap-2 bg-background md:bg-card max-md:[@media(min-height:38rem)]:sticky">
          <div className="glass-scene relative grid min-h-48 min-w-0 place-items-center overflow-hidden rounded-lg bg-cover bg-center p-5 md:min-h-80">
            <canvas
              ref={canvas}
              hidden={!photo}
              aria-hidden="true"
              className="absolute inset-0 size-full bg-white object-cover"
            />
            <style>
              {(solid ? base : css).replaceAll(
                ".glass-panel",
                ".iba-frost-preview"
              )}
            </style>
            <div className="iba-frost-preview relative grid min-h-32 w-4/5 min-w-0 place-content-center justify-items-center gap-3 p-3 text-center md:min-h-48">
              <Layers className="size-7" strokeWidth={1.5} />
              <span className="text-lg font-semibold tracking-tight sm:text-2xl">
                {m.title}
              </span>
            </div>
          </div>
          <p className="glass-automatic min-h-10 content-center text-sm">
            {m.automatic}
          </p>
          <label className="glass-compare min-h-10 items-center gap-2 text-sm">
            <input
              className="size-4 shrink-0 accent-primary"
              type="checkbox"
              checked={solid}
              onChange={(e) => compare(e.target.checked)}
            />
            {m.fallback}
          </label>
        </div>
      </section>
      <section className="grid min-w-0 gap-2 rounded-xl border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.settings}</h2>
          <Button
            variant="ghost"
            size="sm"
            className={buttonClass}
            onClick={() => update(initial)}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div
          className="flex flex-wrap items-center justify-between gap-2 text-sm"
          role="group"
          aria-label={m.tint}
        >
          <span>{m.tint}</span>
          <div className="flex flex-wrap gap-1">
            {(["light", "dark"] as const).map((key) => {
              const dark = key === "dark"
              const active = dark === settings.dark
              return (
                <Button
                  key={key}
                  size="sm"
                  className={buttonClass}
                  variant={active ? "default" : "outline"}
                  aria-pressed={active}
                  onClick={() => update({ ...settings, dark })}
                >
                  <span
                    className={
                      "size-3 rounded-full border border-slate-400 " +
                      (dark ? "bg-slate-900" : "bg-white")
                    }
                  />
                  {m[key]}
                </Button>
              )
            })}
          </div>
        </div>
        {controls.map(([key, max, unit]) => (
          <div key={key} className="grid min-w-0 text-sm">
            <label
              className="flex items-center justify-between gap-2"
              htmlFor={id + key}
            >
              {m[key]}
              <span dir="ltr" className="font-mono text-muted-foreground">
                {settings[key] + unit}
              </span>
            </label>
            <input
              type="range"
              dir="ltr"
              min="0"
              max={max}
              id={id + key}
              aria-label={m[key]}
              aria-valuetext={settings[key] + unit}
              value={settings[key]}
              className="h-9 w-full min-w-0 cursor-pointer accent-primary max-md:scroll-mt-64"
              onChange={(e) =>
                update({ ...settings, [key]: e.target.valueAsNumber })
              }
            />
          </div>
        ))}
      </section>
      <section className="col-span-full grid min-w-0 gap-3 rounded-xl border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">CSS</h2>
          <ToolCopyButton
            key={css}
            value={css}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            variant="default"
            className={buttonClass}
          />
        </div>
        <code
          dir="ltr"
          className="rounded-lg bg-muted p-3 text-sm whitespace-pre-wrap"
        >
          {css}
        </code>
      </section>
    </fieldset>
  )
}
