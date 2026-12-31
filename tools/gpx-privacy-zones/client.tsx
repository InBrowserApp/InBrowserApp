import { useMemo, useRef, useState } from "react"
import {
  readGpxFile,
  writeGpxTracks,
  type GpxPoint,
} from "@workspace/geospatial/gpx"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { OfflineMap } from "@workspace/ui/components/tool/offline-map"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Download, Route } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { readTracks, redact, mapFeatures, type Track } from "./core/zones"
import { example } from "./example"
import type english from "./messages/en.json"

export type Messages = { readonly [Key in keyof typeof english]: string }
type Props = { messages: Messages; lang: string }
type Source = { tracks: Track[]; name: string; key: number }

function Editor({ messages: m, lang, tracks }: Props & { tracks: Track[] }) {
  const [active, setActive] = useState(0)
  const [settings, setSettings] = useState<
    Record<number, { radius: number; extra?: GpxPoint }>
  >({})
  const { radius, extra } = settings[active] ?? { radius: 200 }
  function update(radius: number, extra?: GpxPoint) {
    setSettings({ ...settings, [active]: { radius, extra } })
  }
  const [mode, setMode] = useState<"original" | "preview" | "picking">(
    "original"
  )
  const preview = mode === "preview"
  const picking = mode === "picking"
  const track = tracks[active]!
  const result = useMemo(
    () => redact(track, radius, extra),
    [track, radius, extra]
  )
  const features = useMemo(
    () =>
      preview
        ? mapFeatures(result.segments, [], radius)
        : mapFeatures(track, result.centers, radius),
    [track, result, radius, preview]
  )
  const number = new Intl.NumberFormat(lang)
  function download() {
    const xml = writeGpxTracks([result])
    downloadBlob(
      new Blob([xml], { type: "application/gpx+xml" }),
      "redacted.gpx"
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(17rem,1fr)_minmax(0,2fr)]">
      <Card className="min-w-0">
        <CardContent className="grid min-w-0 gap-4 text-sm">
          {tracks.length > 1 && (
            <label className="grid gap-2 font-medium">
              {m.path}
              <select
                className="min-h-11 w-full min-w-0 rounded-md border bg-background px-2"
                value={active}
                onChange={(event) => {
                  setActive(Number(event.target.value))
                  setMode("original")
                }}
              >
                {tracks.map((_, i) => (
                  <option key={i} value={i}>
                    {m.track.replace("{number}", number.format(i + 1))}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label className="grid gap-1 font-medium">
            <span className="flex items-center justify-between gap-2">
              {m.radius}
              <bdi className="text-xl tabular-nums">
                {number.format(radius)}
              </bdi>
            </span>
            <input
              type="range"
              aria-label={m.radius}
              className="h-8 w-full accent-primary"
              min={50}
              max={2000}
              step={25}
              value={radius}
              onChange={(event) => update(event.target.valueAsNumber, extra)}
            />
          </label>
          <p className="text-muted-foreground">{m.hint}</p>
          <Button
            variant="outline"
            className="h-auto min-h-11 whitespace-normal"
            onClick={() => {
              if (extra) update(radius)
              else setMode(picking ? "original" : "picking")
            }}
          >
            {extra ? m.remove : picking ? m.cancel : m.add}
          </Button>
          {picking && <p role="status">{m.pick}</p>}
        </CardContent>
      </Card>
      <div className="grid min-w-0 gap-3">
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          {(["original", "preview"] as const).map((key) => {
            const selected = preview === (key === "preview")
            return (
              <Button
                key={key}
                aria-pressed={selected}
                disabled={picking}
                variant={selected ? "outline" : "ghost"}
                className="h-auto min-h-10 whitespace-normal"
                onClick={() => setMode(key)}
              >
                {m[key]}
              </Button>
            )
          })}
        </div>
        {preview && !result.kept ? (
          <p
            role="status"
            className="grid h-72 place-items-center rounded-lg border bg-muted/40 p-6 text-center text-sm sm:h-96"
          >
            {m.empty}
          </p>
        ) : (
          <OfflineMap
            messages={m}
            features={features}
            wrapLand
            onPosition={
              picking
                ? ([lon, lat]) => {
                    update(radius, { lon, lat })
                    setMode("original")
                  }
                : undefined
            }
          />
        )}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-card px-4 py-3 text-sm">
          <dl className="flex flex-wrap gap-x-5 gap-y-2" aria-live="polite">
            {(["hidden", "kept", "segments"] as const).map((key) => (
              <div key={key}>
                <dt className="text-muted-foreground">{m[key]}</dt>
                <dd className="text-lg font-semibold tabular-nums">
                  {number.format(
                    key === "segments" ? result.segments.length : result[key]
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <Button
            className="min-h-11 w-full sm:w-auto"
            disabled={!result.kept || picking}
            onClick={download}
          >
            <Download aria-hidden="true" />
            {m.download}
          </Button>
          {(result.kept > 0 || !preview) && (
            <p role="status" className="basis-full text-muted-foreground">
              {result.kept ? m.warning : m.empty}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Client({ messages, lang }: Props) {
  const readId = useRef(0)
  const [source, setSource] = useState<Source>()
  const [error, setError] = useState<"invalid" | "large" | "noTrack">()
  async function open(input: File | string) {
    const key = ++readId.current
    setSource(undefined)
    setError(undefined)
    if (typeof input !== "string" && input.size > 8 * 1024 * 1024) {
      setError("large")
      return
    }
    try {
      const text = typeof input === "string" ? input : await readGpxFile(input)
      if (key !== readId.current) return
      const tracks = readTracks(text)
      if (tracks.length)
        setSource({
          tracks,
          key,
          name: typeof input === "string" ? "figure-eight.gpx" : input.name,
        })
      else setError("noTrack")
    } catch {
      if (key === readId.current) setError("invalid")
    }
  }
  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={source?.name ?? ""}
        accept=".gpx,application/gpx+xml"
        formats=".gpx"
        icon={Route}
        labels={messages}
        example={{ label: messages.example, onClick: () => void open(example) }}
        onFile={(file) => void open(file)}
      />
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {messages[error]}
        </p>
      )}
      {source && (
        <Editor
          key={source.key}
          messages={messages}
          lang={lang}
          tracks={source.tracks}
        />
      )}
    </div>
  )
}
