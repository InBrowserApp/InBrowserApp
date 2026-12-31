import { useState, useEffect, useLayoutEffect, useId, useRef } from "react"
import { createPortal } from "react-dom"
import {
  loadStillPhotoSource,
  canvasBlob,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { PawPrint, Printer, Eraser, Undo2, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  keys,
  visible,
  draw,
  width,
  height,
  type Field,
  type Text,
} from "./flyer"
import type english from "./messages/en.json"
import "./flyer.css"
export type Messages = typeof english
type Photo = { source: LoadedImageSource; name: string }
type Draft = { text: Text; photo?: Photo }
const action = "min-h-11 h-auto max-w-full whitespace-normal"
export default function LostPetFlyer({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const blank = {
    headline: m.defaultTitle,
    name: "",
    details: "",
    seen: "",
    contact: "",
  }
  const [draft, setDraft] = useState<Draft>({ text: blank })
  const [previous, remember] = useState<Draft>()
  const { photo, text } = draft
  const [status, setStatus] = useState<"idle" | "loading" | "photoError">(
    "idle"
  )
  const [failed, fail] = useState<"render" | "download">()
  const [errors, mark] = useState<Field[]>([])
  const [saving, save] = useState(false)
  const latest = useRef(0)
  const [mounted, mount] = useState(false)
  const pristine = !photo && keys.every((k) => text[k] === blank[k])
  const current = photo ?? previous?.photo
  const canvas = useRef<HTMLCanvasElement>(null)
  const paper = useRef<HTMLCanvasElement>(null)
  const picker = useRef<HTMLButtonElement>(null)
  const id = useId()
  const rtl = lang === "ar" || lang === "he"
  useEffect(() => () => current?.source.cleanup?.(), [current])
  useEffect(() => {
    mount(true)
    return () => {
      latest.current = 0
    }
  }, [])
  useLayoutEffect(() => {
    try {
      const bad = draw(canvas.current!, photo?.source, text, m.seen, rtl)
      mark(bad)
      if (paper.current)
        paper.current.getContext("2d")!.drawImage(canvas.current!, 0, 0)
      fail(undefined)
    } catch {
      fail("render")
    }
  }, [photo, text, m.seen, rtl])
  async function open(file: File) {
    const request = ++latest.current
    setStatus("loading")
    try {
      if (file.size > 20 * 1024 ** 2) throw RangeError()
      const source = await loadStillPhotoSource(
        file,
        undefined,
        (s) => s.width * s.height <= 40000000
      )
      if (latest.current !== request) {
        source.cleanup?.()
        return
      }
      remember(undefined)
      setDraft((d) => ({ ...d, photo: { name: file.name, source } }))
      setStatus("idle")
    } catch {
      if (latest.current === request) setStatus("photoError")
    }
  }
  function edit(k: Field, value: string) {
    // Arabic-Indic digit groups can reverse order in the canvas even in LTR.
    if (k === "contact") {
      value = value.replace(/\p{Bidi_Control}/gu, "")
      if (!value.includes("@"))
        value = value.replace(/[٠-٩۰-۹]/g, (d) => String(d.charCodeAt(0) & 15))
    }
    remember(undefined)
    setDraft({ ...draft, text: { ...text, [k]: value } })
  }
  async function download() {
    fail(undefined)
    save(true)
    try {
      const blob = await canvasBlob(canvas.current!, "image/jpeg", 0.94)
      if (!blob) throw Error()
      downloadBlob(blob, "lost-pet-flyer.jpg")
    } catch {
      fail("download")
    } finally {
      save(false)
    }
  }
  const ready =
    photo &&
    visible(text.headline) &&
    visible(text.contact) &&
    !errors.length &&
    failed !== "render" &&
    status !== "loading"
  return (
    <div className="grid min-w-0 gap-5 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="grid min-w-0 content-start gap-3">
        <FileDropPicker
          name={photo?.name ?? ""}
          compactName
          labels={m}
          icon={PawPrint}
          buttonRef={picker}
          formats="JPG · PNG · WebP · 20 MiB"
          accept="image/jpeg,image/png,image/webp"
          onFile={open}
        />
        {status !== "idle" && (
          <p
            role={status === "loading" ? "status" : "alert"}
            className={
              status === "loading" ? "text-sm" : "text-sm text-destructive"
            }
          >
            {m[status]}
          </p>
        )}
        {keys.map((k) => (
          <label className="grid min-w-0 gap-1.5 text-sm font-medium" key={k}>
            {m[k]}
            <Input
              className="h-11 min-w-0 font-normal md:text-base"
              autoComplete="off"
              dir={k === "contact" ? "ltr" : "auto"}
              value={text[k]}
              placeholder={k === "headline" ? m.defaultTitle : m[`${k}Hint`]}
              aria-invalid={errors.includes(k)}
              aria-describedby={errors.includes(k) ? id + k : undefined}
              onChange={(e) => edit(k, e.target.value)}
            />
            {errors.includes(k) && (
              <span id={id + k} role="alert" className="text-destructive">
                {m.tooLong}
              </span>
            )}
          </label>
        ))}
      </div>
      <div className="grid min-w-0 content-start gap-3">
        <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-lg border shadow-sm">
          <canvas
            ref={canvas}
            width={width}
            height={height}
            role="img"
            aria-label={[m.preview, ...Object.values(text)].join(" · ")}
            className="block h-auto w-full bg-white"
          />
          {!photo && (
            <PawPrint className="absolute start-1/2 top-[39%] size-[15%] -translate-x-1/2 -translate-y-1/2 text-gray-400 rtl:translate-x-1/2" />
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            disabled={!ready || saving}
            onClick={download}
          >
            <Download />
            {m.download}
          </Button>
          <Button
            className={action}
            variant="outline"
            disabled={!ready}
            onClick={() => window.print()}
          >
            <Printer />
            {m.print}
          </Button>
          <Button
            className={action}
            variant="ghost"
            disabled={!previous && pristine && status === "idle"}
            onClick={() => {
              latest.current++
              setStatus("idle")
              remember(previous || pristine ? undefined : draft)
              setDraft(previous ?? { text: blank })
              picker.current?.focus()
            }}
          >
            {previous ? <Undo2 /> : <Eraser />}
            {previous ? m.undo : m.clear}
          </Button>
        </div>
        {failed && (
          <p role="alert" className="text-sm text-destructive">
            {m.failed}
          </p>
        )}
      </div>
      {mounted &&
        createPortal(
          <div className="pet-flyer-print" aria-hidden="true">
            {!ready && <p>{errors.length ? m.tooLong : m.hint}</p>}
            {photo && (
              <canvas
                ref={paper}
                width={width}
                height={height}
                hidden={!ready}
              />
            )}
          </div>,
          document.body
        )}
    </div>
  )
}
