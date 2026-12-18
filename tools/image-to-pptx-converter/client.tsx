import { useEffect, useRef, useState } from "react"
import {
  pictureBytes,
  slideSize,
  writeDeck,
  type Layout,
} from "@workspace/picture-slides"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import {
  ChevronLeft,
  ChevronRight,
  Trash2,
  Download,
  Presentation,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { prepare, maxBytes, type Photo } from "./core/album"
import type english from "./messages/en.json"

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: typeof english
}) {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [layout, setLayout] = useState<Layout>("wide")
  const [busy, setBusy] = useState("")
  const [error, setError] = useState("")
  const job = useRef(0)
  const serial = useRef(0)
  useEffect(
    () => () => {
      job.current++
    },
    []
  )
  const first = photos[0]
  const size = first && slideSize(layout, first.width / first.height)
  const ratio = size && size.width / size.height
  function label(page: number, total: number, template = m.slide) {
    return template
      .replace("{page}", page.toLocaleString(lang))
      .replace("{total}", total.toLocaleString(lang))
  }
  async function add(files: File[]) {
    const token = ++job.current
    setError("")
    const next = [...photos]
    let bytes = photos.reduce((sum, p) => sum + pictureBytes(p.data), 0)
    let invalid = 0
    const skipped: string[] = []
    for (const [index, file] of files.entries()) {
      if (next.length >= 40) {
        skipped.push(file.name)
        continue
      }
      setBusy(label(index + 1, files.length, m.reading))
      try {
        const picture = await prepare(file)
        const length = pictureBytes(picture.data)
        if (bytes + length > maxBytes) skipped.push(file.name)
        else {
          bytes += length
          next.push({ ...picture, name: file.name, id: ++serial.current })
        }
      } catch {
        invalid++
        skipped.push(file.name)
      }
      if (token !== job.current) return
    }
    setPhotos(next)
    setBusy("")
    if (skipped.length) {
      const names = skipped.slice(0, 4).join(", ")
      const more =
        skipped.length > 4
          ? " … +" + (skipped.length - 4).toLocaleString(lang)
          : ""
      setError(
        [
          invalid ? m.invalid : "",
          skipped.length > invalid ? m.limit : "",
          m.skipped +
            " (" +
            skipped.length.toLocaleString(lang) +
            ") — " +
            names +
            more,
        ]
          .filter(Boolean)
          .join(" ")
      )
    }
  }
  async function save() {
    const token = ++job.current
    setBusy(m.saving)
    setError("")
    try {
      const { file } = await writeDeck(photos, layout, label)
      if (token === job.current) downloadBlob(file, "slides.pptx")
    } catch {
      if (token === job.current) setError(m.failed)
    } finally {
      if (token === job.current) setBusy("")
    }
  }
  function move(index: number, offset: number) {
    const next = [...photos]
    next[index] = photos[index + offset]!
    next[index + offset] = photos[index]!
    setPhotos(next)
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="flex-1 basis-64 text-sm text-muted-foreground">
          {m.hint}
        </p>
        <label className="flex max-w-full flex-wrap items-center gap-2 text-sm font-medium">
          {m.format}
          <select
            className="h-11 max-w-full rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
            value={layout}
            disabled={!!busy}
            onChange={(e) => setLayout(e.target.value as Layout)}
          >
            <option value="wide">{m.wide}</option>
            <option value="match">{m.match}</option>
          </select>
        </label>
      </div>
      {busy ? (
        <div className="flex flex-wrap items-center gap-3 rounded-lg border p-4">
          <Spinner />
          <span role="status" className="flex-1 text-sm">
            {busy}
          </span>
          <Button
            variant="outline"
            onClick={() => {
              job.current++
              setBusy("")
            }}
          >
            {m.cancel}
          </Button>
        </div>
      ) : (
        <FileDropPicker
          name={first ? "slides.pptx" : ""}
          labels={m}
          icon={Presentation}
          accept="image/jpeg,image/png,image/webp"
          formats="JPG · PNG · WebP"
          onFiles={add}
        />
      )}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {ratio && (
        <fieldset disabled={!!busy} className="grid min-w-0 gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button
              variant="outline"

              onClick={() => {
                setPhotos([])
                setError("")
              }}
            >
              {m.clear}
            </Button>
            <Button onClick={save}>
              <Download />
              {m.download}
            </Button>
          </div>
          <ol className="grid min-w-0 grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-3">
            {photos.map((photo, index) => {
              const slide = label(index + 1, photos.length)
              return (
                <li
                  key={photo.id}
                  className="grid min-w-0 content-start gap-2 rounded-xl border p-3"
                >
                  <img
                    className="mx-auto w-full border bg-white object-contain"
                    style={{
                      aspectRatio: ratio,
                      maxWidth: ratio * 240,
                    }}
                    loading="lazy"
                    src={photo.data}
                    alt={slide}
                  />
                  <bdi className="truncate text-sm" title={photo.name}>
                    {photo.name}
                  </bdi>
                  <div className="flex items-center gap-1">
                    <span className="me-auto text-sm tabular-nums">
                      {(index + 1).toLocaleString(lang)}
                    </span>
                    {photos.length > 1 && (
                      <>
                        {" "}
                        <DocumentIconButton
                          label={m.previous + " · " + slide}
                          disabled={!index}
                          onClick={() => move(index, -1)}
                        >
                          <ChevronLeft className="rtl:rotate-180" />
                        </DocumentIconButton>
                        <DocumentIconButton
                          label={m.next + " · " + slide}
                          disabled={index === photos.length - 1}
                          onClick={() => move(index, 1)}
                        >
                          <ChevronRight className="rtl:rotate-180" />
                        </DocumentIconButton>
                      </>
                    )}{" "}
                    <DocumentIconButton
                      label={m.remove + " · " + slide}

                      onClick={() => {
                        setPhotos(photos.filter((p) => p !== photo))
                        setError("")
                      }}
                    >
                      <Trash2 />
                    </DocumentIconButton>
                  </div>
                </li>
              )
            })}
          </ol>
        </fieldset>
      )}
    </div>
  )
}
