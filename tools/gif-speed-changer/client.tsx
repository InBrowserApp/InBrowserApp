import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Film, Play, Square } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import {
  inspect,
  maxBytes,
  type Animation,
} from "@workspace/raster-image/gif-inspect"
import { retime, timing } from "./core/timing"
import type english from "./messages/en.json"
export type Messages = typeof english
type Source = Animation & { file: File; poster: string; name: string }
type Props = { lang: string; messages: Messages }

async function poster(file: File) {
  const bitmap = await createImageBitmap(file)
  try {
    const scale = Math.min(1, 900 / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement("canvas")
    canvas.width = Math.max(1, Math.round(bitmap.width * scale))
    canvas.height = Math.max(1, Math.round(bitmap.height * scale))
    canvas
      .getContext("2d")!
      .drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL()
  } finally {
    bitmap.close()
  }
}

export default function GifSpeedChanger({ lang, messages: m }: Props) {
  const [source, setSource] = useState<Source>()
  const [status, setStatus] = useState<"reading" | "invalid" | "limit">()
  const sequence = useRef(0)
  useEffect(
    () => () => {
      sequence.current++
    },
    []
  )
  async function open(input?: File) {
    const id = ++sequence.current
    setSource(undefined)
    setStatus("reading")
    try {
      const file =
        input ??
        new File(
          [
            await (
              await fetch(new URL("./sample.gif", import.meta.url))
            ).blob(),
          ],
          "example.gif",
          { type: "image/gif" }
        )
      const gif =
        file.size > maxBytes
          ? "limit"
          : inspect(new Uint8Array(await file.arrayBuffer()))
      if (id !== sequence.current) return
      if (typeof gif === "string") {
        setStatus(gif)
        return
      }
      const still = await poster(file)
      if (id !== sequence.current) return
      setSource({ ...gif, file, poster: still, name: input?.name ?? m.sample })
      setStatus(undefined)
    } catch {
      if (id === sequence.current) setStatus("invalid")
    }
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal">
      <FileDropPicker
        accept=".gif,image/gif"
        name={source?.name ?? ""}
        compactName
        labels={m}
        icon={Film}
        formats="GIF · ≤ 25 MB"
        onFile={open}
        example={{ label: m.example, onClick: () => open() }}
      />
      {status && (
        <p
          role={status === "reading" ? "status" : "alert"}
          className={
            status === "reading" ? "text-sm" : "text-sm text-destructive"
          }
        >
          {m[status]}
        </p>
      )}
      {source && <Editor source={source} messages={m} lang={lang} />}
    </div>
  )
}

function Editor({ source, messages: m, lang }: Props & { source: Source }) {
  const [percent, setPercent] = useState(200)
  const [playing, setPlaying] = useState<Blob | null>(null)
  const url = useObjectUrl(playing)
  const { frames, file } = source
  const result = timing(frames, percent)
  const seconds = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "second",
    maximumFractionDigits: 2,
  })
  const rate = (n: number) => (n / 100).toLocaleString(lang) + "×"
  function change(n: number) {
    if (n === percent) return
    setPlaying(null)
    setPercent(n)
  }
  function animation() {
    return result.changed ? retime(file, frames, result.delays) : file
  }
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
      <div className="grid min-w-0 gap-3">
        <div className="flex min-h-40 items-center justify-center overflow-hidden rounded-xl border bg-muted/40">
          <img
            src={playing && url ? url : source.poster}
            alt={m.preview}
            width={source.width}
            height={source.height}
            className="h-auto max-h-[38svh] max-w-full object-contain md:max-h-96"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button
            variant="outline"
            onClick={() => setPlaying(playing ? null : animation())}
          >
            {playing ? <Square /> : <Play />}
            {playing ? m.stop : m.play}
          </Button>
          <bdi className="text-sm text-muted-foreground">
            {source.width} × {source.height} px
          </bdi>
        </div>
      </div>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4">
        <label className="grid min-w-0 gap-1">
          <span className="flex flex-wrap items-center justify-between gap-2 font-medium">
            {m.speed}
            <bdi dir="ltr" aria-hidden="true" className="text-xl tabular-nums">
              {rate(percent)}
            </bdi>
          </span>
          <input
            className="h-10 w-full min-w-0 cursor-pointer accent-primary"
            type="range"
            min="25"
            max="400"
            step="5"
            value={percent}
            dir="ltr"
            aria-valuetext={rate(percent)}
            onChange={(e) => change(e.target.valueAsNumber)}
          />
        </label>
        <div dir="ltr" className="flex flex-wrap gap-2">
          {[50, 100, 150, 200, 400].map((n) => (
            <Button
              key={n}
              className="grow px-2"
              variant={n === percent ? "default" : "outline"}
              aria-pressed={n === percent}
              onClick={() => change(n)}
            >
              {rate(n)}
            </Button>
          ))}
        </div>
        <dl className="grid gap-2 text-sm">
          {(["frames", "before", "after"] as const).map((key) => (
            <div className="flex flex-wrap justify-between gap-2" key={key}>
              <dt>{m[key]}</dt>
              <dd className="font-medium tabular-nums">
                <bdi>
                  {key === "frames"
                    ? frames.length.toLocaleString(lang)
                    : seconds.format(result[key] / 100)}
                </bdi>
              </dd>
            </div>
          ))}
        </dl>
        <div className="grid gap-1 text-sm text-muted-foreground">
          <p>{m.pass}</p>
          {result.short && <p>{m.short}</p>}
          {result.clamped && <p>{m.clamped}</p>}
          {!result.changed && percent !== 100 && <p role="status">{m.same}</p>}
        </div>
        <Button
          disabled={!result.changed}
          onClick={() =>
            downloadBlob(
              playing ?? animation(),
              file.name.replace(/\.gif$/i, "") + "-" + percent + "pct.gif"
            )
          }
        >
          <Download />
          {m.download}
        </Button>
      </div>
    </div>
  )
}
