import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, ImageIcon, RotateCcw } from "@workspace/ui/icons"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  loadStillPhotoSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import { defaults, fits, draw, renderPng } from "./core/vignette"
import type english from "./messages/en.json"
export type Messages = typeof english
type Photo = LoadedImageSource & { name: string; id: number }
export default function AddVignetteToPhoto({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const sequence = useRef(0)
  const [image, setImage] = useState<Photo | null>(null)
  const [status, setStatus] = useState<"loading" | "limit" | "failed" | null>(
    null
  )
  useEffect(
    () => () => {
      sequence.current++
    },
    []
  )
  useEffect(() => image?.cleanup, [image])
  async function open(file?: File) {
    const id = ++sequence.current
    if (file && file.size > 64 * 1024 ** 2) {
      setStatus("limit")
      return
    }
    setStatus("loading")
    try {
      let input = file
      if (!input) {
        // NPS / Alessandra Puig-Santana, public domain.
        // https://commons.wikimedia.org/wiki/File:Sunsets_in_Joshua_Tree_(49867901701).jpg
        const response = await fetch(
          new URL("./assets/sample.jpg", import.meta.url)
        )
        input = new File([await response.blob()], "sample.jpg", {
          type: "image/jpeg",
        })
      }
      if (id !== sequence.current) return
      const photo = await loadStillPhotoSource(input, undefined, fits)
      if (id !== sequence.current || !fits(photo)) {
        photo.cleanup?.()
        if (id === sequence.current) setStatus("failed")
        return
      }
      setImage({ ...photo, id, name: file?.name ?? m.sampleName })
      setStatus(null)
    } catch {
      if (id === sequence.current) setStatus("failed")
    }
  }
  const loading = status === "loading"
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <FileDropPicker
        name={image?.name ?? ""}
        compactName
        labels={m}
        icon={ImageIcon}
        accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp"
        formats="PNG · JPEG · WebP"
        onFile={open}
        example={{ label: m.example, onClick: () => open() }}
      />
      {status && (
        <p
          role={!loading ? "alert" : "status"}
          className={!loading ? "text-sm text-destructive" : "text-sm"}
        >
          {m[status]}
        </p>
      )}
      {image && (
        <Editor
          lang={lang}
          key={image.id}
          photo={image}
          m={m}
          loading={loading}
        />
      )}
    </div>
  )
}
function Editor({
  photo,
  m,
  lang,
  loading,
}: {
  photo: Photo
  m: Messages
  lang: string
  loading: boolean
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [settings, setSettings] = useState(defaults)
  const [showEffect, setShowEffect] = useState(true)
  const [failed, setFailed] = useState(false)
  const [state, setState] = useState<"saving" | "saveError" | null>(null)
  const { width, height } = photo
  const scale = Math.min(1, 1280 / Math.max(width, height))
  const percent = new Intl.NumberFormat(lang, { style: "percent" })
  const saving = state === "saving"
  useLayoutEffect(() => {
    try {
      draw(
        canvas.current!.getContext("2d")!,
        photo,
        showEffect ? settings : null
      )
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }, [photo, settings, showEffect])
  function edit(change: Partial<typeof defaults>) {
    setSettings({ ...settings, ...change })
    setShowEffect(true)
    setState(null)
  }
  async function save() {
    setState("saving")
    try {
      const blob = await renderPng(photo, settings)
      const suffix = "-vignette.png"
      downloadBlob(
        blob,
        fitDownloadName(
          photo.name.replace(/\.[^.]+$/, "") || "image",
          suffix.length
        ) + suffix
      )
      setState(null)
    } catch {
      setState("saveError")
    }
  }
  function choices(
    first: string,
    second: string,
    selected: boolean,
    choose: (next: boolean) => void
  ) {
    return (
      <div
        role="group"
        aria-label={first + " / " + second}
        className="flex max-w-full gap-1 rounded-lg bg-muted p-1"
      >
        {[false, true].map((value) => (
          <Button
            type="button"
            key={value ? second : first}
            aria-pressed={selected === value}
            variant={selected === value ? "default" : "ghost"}
            className="h-auto min-h-9 min-w-0 flex-auto whitespace-normal"
            onClick={() => choose(value)}
          >
            {value ? second : first}
          </Button>
        ))}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 gap-4 md:grid-cols-[minmax(0,1fr)_minmax(17rem,32%)]">
      <div className="grid min-w-0 content-start gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {choices(m.original, m.adjusted, showEffect, setShowEffect)}
          <bdi dir="ltr" className="text-sm text-muted-foreground">
            {width} × {height} px
          </bdi>
        </div>
        <div className="flex min-h-36 items-center justify-center overflow-hidden rounded-xl border bg-muted/40">
          <canvas
            ref={canvas}
            width={Math.max(1, Math.round(width * scale))}
            height={Math.max(1, Math.round(height * scale))}
            role="img"
            aria-label={showEffect ? m.adjusted : m.original}
            className="block h-auto max-h-[36svh] max-w-full cursor-crosshair md:max-h-[32rem]"
            onPointerUp={(e) => {
              if (saving || e.button !== 0) return
              const box = e.currentTarget.getBoundingClientRect()
              const x = Math.round(((e.clientX - box.left) * 100) / box.width)
              const y = Math.round(((e.clientY - box.top) * 100) / box.height)
              if (x >= 0 && x <= 100 && y >= 0 && y <= 100) edit({ x, y })
            }}
          />
        </div>
        {failed ? (
          <p role="alert" className="text-sm text-destructive">
            {m.previewError}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        )}
      </div>
      <fieldset
        disabled={saving}
        className="grid min-w-0 gap-3 self-start rounded-xl border bg-card p-4"
      >
        {choices(m.dark, m.light, settings.light, (light) => edit({ light }))}
        {(["strength", "size", "x", "y"] as const).map((key) => {
          const value = percent.format(settings[key] / 100)
          return (
            <label key={key} className="grid min-w-0 text-sm font-medium">
              <span className="flex flex-wrap justify-between gap-1">
                {m[key]}
                <bdi className="tabular-nums">{value}</bdi>
              </span>
              <input
                dir="ltr"
                type="range"
                aria-label={m[key]}
                aria-valuetext={value}
                value={settings[key]}
                onChange={(e) => edit({ [key]: e.currentTarget.valueAsNumber })}
                className="h-8 w-full min-w-0 cursor-pointer accent-primary"
              />
            </label>
          )
        })}
        <Button
          variant="outline"
          className="h-auto min-h-10 whitespace-normal"
          onClick={() => edit(defaults)}
        >
          <RotateCcw />
          {m.reset}
        </Button>
        <Button
          disabled={loading || failed}
          className="h-auto min-h-11 whitespace-normal"
          onClick={() => void save()}
        >
          <Download />
          {saving ? m.saving : m.download}
        </Button>
        {state === "saveError" && (
          <p role="alert" className="text-sm text-destructive">
            {m.saveError}
          </p>
        )}
      </fieldset>
    </div>
  )
}
