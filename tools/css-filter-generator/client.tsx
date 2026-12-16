import { useState, useRef, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { ImageIcon, RotateCcw } from "@workspace/ui/icons"
import { compose, controls, neutral, thumbnail } from "./core/filter"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function CssFilterGenerator({
  messages: m,
  sample,
}: {
  messages: Messages
  sample: string
}) {
  const [ready, setReady] = useState(false)
  const [settings, set] = useState({ ...neutral, contrast: 110, saturate: 125 })
  const [original, compare] = useState(false)
  const [photo, setPhoto] = useState<Blob>()
  const [src, setSrc] = useState(sample)
  const [status, setStatus] = useState<"loading" | "error" | null>(null)
  const picker = useRef<HTMLInputElement>(null)
  useEffect(() => setReady(true), [])
  useEffect(() => {
    if (!photo) {
      setSrc(sample)
      return
    }
    const url = URL.createObjectURL(photo)
    setSrc(url)
    return () => URL.revokeObjectURL(url)
  }, [photo, sample])
  async function choose(file: File) {
    setStatus("loading")
    try {
      setPhoto(await thumbnail(file))
      setStatus(null)
    } catch {
      setStatus("error")
    }
  }
  const filter = compose(settings)
  const css = `filter: ${filter};`
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className="contents md:col-start-1 md:row-start-1 md:grid md:min-w-0 md:gap-4 md:rounded-xl md:border md:bg-card md:p-5">
        <div className="row-start-1 flex flex-wrap items-center gap-2">
          <input
            ref={picker}
            type="file"
            hidden
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => {
              const file = e.currentTarget.files?.[0]
              e.currentTarget.value = ""
              if (file) void choose(file)
            }}
          />
          <Button
            variant="outline"
            disabled={status === "loading"}
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => picker.current?.click()}
          >
            <ImageIcon />
            {status === "loading" ? m.loading : m.choose}
          </Button>
          {photo && (
            <Button
              variant="ghost"
              disabled={status === "loading"}
              className="h-auto min-h-10 max-w-full whitespace-normal"
              onClick={() => {
                setPhoto(undefined)
                setStatus(null)
              }}
            >
              {m.sample}
            </Button>
          )}
          {status === "error" && (
            <p role="alert" className="w-full text-sm text-destructive">
              {m.error}
            </p>
          )}
        </div>
        <div className="top-0 z-10 row-start-2 grid min-w-0 rounded-lg bg-background max-md:[@media(min-height:36rem)]:sticky">
          <div className="grid h-40 place-items-center overflow-hidden rounded-lg bg-muted [background-image:repeating-conic-gradient(var(--border)_0_25%,transparent_0_50%)] [background-size:20px_20px] md:h-60 lg:h-72">
            <img
              alt={m.preview}
              src={src}
              style={{ filter: original ? "none" : filter }}
              className="size-full min-h-0 min-w-0 object-contain [forced-color-adjust:none]"
            />
          </div>
          <label className="flex min-h-10 cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="size-4 shrink-0 accent-primary"
              checked={original}
              onChange={(e) => compare(e.currentTarget.checked)}
            />
            {m.original}
          </label>
        </div>
        <code
          dir="ltr"
          className="min-w-0 rounded-lg bg-muted p-3 text-sm whitespace-pre-wrap select-all"
        >
          {css}
        </code>
        <ToolCopyButton
          key={css}
          value={css}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          variant="default"
          className="h-auto min-h-10 max-w-full whitespace-normal"
        />
      </div>
      <div className="row-start-3 grid min-w-0 gap-1 rounded-xl border bg-card p-4 sm:p-5 md:col-start-2 md:row-start-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.controls}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-10 max-w-full whitespace-normal max-md:scroll-mt-56"
            onClick={() => {
              set(neutral)
              compare(false)
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        {controls.map(([key, max, unit]) => (
          <label
            key={key}
            className="grid min-w-0 grid-cols-[1fr_auto] items-center gap-x-2 text-sm"
          >
            {m[key]}
            <span dir="ltr" className="font-mono text-muted-foreground">
              {settings[key] + unit}
            </span>
            <input
              type="range"
              dir="ltr"
              aria-label={m[key]}
              aria-valuetext={settings[key] + unit}
              min={0}
              max={max}
              value={settings[key]}
              className="col-span-2 h-8 w-full min-w-0 cursor-pointer accent-primary max-md:scroll-mt-56"
              onChange={(e) => {
                set({ ...settings, [key]: e.currentTarget.valueAsNumber })
                compare(false)
              }}
            />
          </label>
        ))}
      </div>
    </fieldset>
  )
}
