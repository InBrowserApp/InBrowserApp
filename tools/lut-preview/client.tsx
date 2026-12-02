import { useEffect, useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Slider } from "@workspace/ui/components/ui/slider"
import { FileText, ImageIcon, ImageUp } from "@workspace/ui/icons"

import { Comparison } from "./comparison"
import { exampleCube } from "./cube"
import type { CubeLut } from "./cube"
import { FileControl } from "./file-control"
import type English from "./messages/en.json"
import { photoAccept, readPhoto } from "./photo"
import { runWorker } from "./run-worker"

type Photo = { name: string; image: ImageData }
type Lut = { name: string; cube: CubeLut }
type Preview = { photo: Photo; lut: Lut; pixels: Float32Array | null }
type LutError = "" | "invalidLut" | "unsupportedLut" | "previewError"

const maxLutBytes = 32 * 1024 * 1024

export default function LutPreview({
  lang,
  messages: m,
  sampleUrl,
}: {
  lang: string
  messages: Omit<typeof English, "article">
  sampleUrl: string
}) {
  const [ready, setReady] = useState(false)
  const [photo, setPhoto] = useState<Photo | null>(null)
  const [lut, setLut] = useState<Lut | null>(null)
  const [preview, setPreview] = useState<Preview | null>(null)
  const [strength, setStrength] = useState(100)
  const [split, setSplit] = useState(50)
  const [readingPhoto, setReadingPhoto] = useState(false)
  const [readingLut, setReadingLut] = useState(false)
  const [photoError, setPhotoError] = useState(false)
  const [lutError, setLutError] = useState<LutError>("")
  const jobs = useRef({ photoRevision: 0, lutRevision: 0, stopParse: () => {} })
  const percent = new Intl.NumberFormat(lang, { style: "percent" })
  const matching =
    preview?.photo === photo && preview.lut === lut ? preview : null
  const graded = matching?.pixels ?? null

  useEffect(() => {
    setReady(true)
    const running = jobs.current
    return () => {
      running.photoRevision++
      running.lutRevision++
      running.stopParse()
    }
  }, [])

  useEffect(() => {
    if (!photo || !lut) return
    const image = photo.image.data.slice()
    return runWorker(
      { type: "apply", image, lut: lut.cube },
      (reply) => {
        setPreview({
          photo,
          lut,
          pixels: reply.type === "applied" ? reply.pixels : null,
        })
      },
      [image.buffer]
    )
  }, [photo, lut])

  async function openPhoto(source: File | Promise<File>, sample = false) {
    const revision = ++jobs.current.photoRevision
    const lutAtStart = jobs.current.lutRevision
    setPhotoError(false)
    setReadingPhoto(true)
    try {
      const file = await source
      const image = await readPhoto(file)
      if (revision !== jobs.current.photoRevision) return

      setPhoto({ name: file.name, image })
      if (sample && lutAtStart === jobs.current.lutRevision) {
        jobs.current.stopParse()
        setReadingLut(false)
        setLutError("")
        setLut({ name: "warm-example.cube", cube: exampleCube() })
        setStrength(100)
        setSplit(50)
      }
    } catch {
      if (revision === jobs.current.photoRevision) setPhotoError(true)
    } finally {
      if (revision === jobs.current.photoRevision) setReadingPhoto(false)
    }
  }

  function openLut(file: File) {
    const revision = ++jobs.current.lutRevision
    jobs.current.stopParse()
    setLutError("")
    if (file.size > maxLutBytes) {
      setLutError("unsupportedLut")
      setReadingLut(false)
      return
    }
    setReadingLut(true)
    jobs.current.stopParse = runWorker({ type: "parse", file }, (reply) => {
      if (revision !== jobs.current.lutRevision) return
      if (reply.type === "parsed") setLut({ name: file.name, cube: reply.lut })
      else setLutError(reply.type === "error" ? reply.code : "invalidLut")
      setReadingLut(false)
    })
  }

  function tryExample() {
    const sample = fetch(sampleUrl).then(async (response) => {
      if (!response.ok) throw new Error("Example photo unavailable")
      return new File([await response.blob()], "example-photo.webp", {
        type: "image/webp",
      })
    })
    void openPhoto(sample, true)
  }

  function formatPercent(value: number) {
    return percent.format(value / 100)
  }

  const waiting = readingPhoto || readingLut || (photo && lut && !matching)
  const status = waiting
    ? m.loading
    : matching && !graded
      ? m.previewError
      : photo && !lut
        ? m.needLut
        : ""

  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_19rem]">
      <div className="grid min-w-0 gap-3 lg:col-start-2 lg:row-start-1">
        <div className="grid min-w-0 gap-3 min-[360px]:grid-cols-2 lg:grid-cols-1">
          <FileControl
            label={m.photo}
            action={m.choosePhoto}
            formats={m.photoFormats}
            name={photo?.name}
            accept={photoAccept}
            ready={ready}
            error={photoError ? m.photoError : ""}
            icon={<ImageUp data-icon="inline-start" aria-hidden="true" />}
            onFile={(file) => void openPhoto(file)}
          />
          <FileControl
            label={m.lut}
            action={m.chooseLut}
            formats={m.lutFormats}
            name={lut?.name}
            accept=".cube,text/plain"
            ready={ready}
            error={lutError ? m[lutError] : ""}
            icon={<FileText data-icon="inline-start" aria-hidden="true" />}
            onFile={openLut}
          />
        </div>
        {graded && (
          <div className="grid gap-3 rounded-lg border bg-card p-3">
            <div className="flex flex-wrap items-baseline justify-between gap-1 text-sm">
              <span className="font-semibold">{m.strength}</span>
              <bdi className="text-muted-foreground tabular-nums">
                {formatPercent(strength)}
              </bdi>
            </div>
            <Slider
              min={0}
              max={100}
              step={1}
              value={[strength]}
              aria-label={m.strength}
              aria-valuetext={formatPercent(strength)}
              dir="ltr"
              className="min-h-7"
              onValueChange={([value]) => setStrength(value!)}
            />
          </div>
        )}
        <Button
          type="button"
          variant="ghost"
          disabled={!ready}
          className="h-auto min-h-10 justify-self-start whitespace-normal"
          onClick={tryExample}
        >
          <ImageIcon data-icon="inline-start" aria-hidden="true" />
          {m.example}
        </Button>
      </div>

      <div className="min-w-0 lg:col-start-1 lg:row-start-1">
        <Comparison
          photo={photo?.image ?? null}
          pixels={graded}
          strength={strength}
          split={split}
          onSplit={setSplit}
          formatPercent={formatPercent}
          status={status}
          messages={m}
        />
      </div>
    </div>
  )
}
