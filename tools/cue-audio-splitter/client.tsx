import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { FileMusic, LoaderCircle, TriangleAlert } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { parseCue, trackRanges } from "./core/cue"
import { cueEncodings, decodeCue } from "./core/encoding"
import { TrackList } from "./track-list"
import type { AudioInfo } from "./core/audio"
import type { CueAlbum, TrackRange } from "./core/cue"
import type messages from "./messages/en.json"

type Files = { audio?: File; cue?: File }
type Failure =
  | "cueError"
  | "invalidCue"
  | "multipleFiles"
  | "audioError"
  | "outOfRange"
type Preview =
  | { error: Failure }
  | { audio: AudioInfo; album: CueAlbum; tracks: TrackRange[] }

type Result =
  | { track: number }
  | { pieces: File[]; zip?: "packing" | Blob }
  | null

export default function CueAudioSplitter({
  messages: m,
  lang,
}: {
  messages: typeof messages
  lang: string
}) {
  const [files, setFiles] = useState<Files>({})
  const [encoding, setEncoding] = useState<string>(cueEncodings[0][0])
  const [showEncoding, setShowEncoding] = useState(false)
  const [preview, setPreview] = useState<Preview | null>(null)
  const [result, setResult] = useState<Result>(null)
  const [error, setError] = useState<
    "fileTypes" | "splitError" | "zipError" | null
  >(null)
  const operation = useRef<AbortController | null>(null)

  useEffect(() => () => operation.current?.abort(), [])
  useEffect(() => {
    if (!files.audio || !files.cue) return
    const { audio, cue } = files
    const request = new AbortController()

    async function inspect() {
      let decoded
      try {
        decoded = decodeCue(await cue.arrayBuffer(), encoding)
      } catch {
        if (!request.signal.aborted) setPreview({ error: "cueError" })
        return
      }
      if (request.signal.aborted) return
      setShowEncoding(decoded.legacy)
      const parsed = parseCue(decoded.text)
      if ("error" in parsed) {
        setPreview(parsed)
        return
      }

      try {
        const { probeAudio } = await import("./media")
        const info = await probeAudio(audio, request.signal)
        if (request.signal.aborted) return
        if (!info) {
          setPreview({ error: "audioError" })
          return
        }
        const tracks = trackRanges(parsed.album.tracks, info.rate, info.samples)
        setPreview(
          tracks
            ? { audio: info, album: parsed.album, tracks }
            : { error: "outOfRange" }
        )
      } catch {
        if (!request.signal.aborted) setPreview({ error: "audioError" })
      }
    }

    void inspect()
    return () => request.abort()
  }, [files, encoding])

  function cancel() {
    operation.current?.abort()
    setResult((current) =>
      current && "pieces" in current ? { pieces: current.pieces } : null
    )
  }

  function resetPreview() {
    operation.current?.abort()
    setResult(null)
    setError(null)
    setPreview(null)
  }

  function pick(picked: File[]) {
    const next: Files = {}
    for (const file of picked) {
      const kind = /\.cue$/i.test(file.name)
        ? "cue"
        : /\.(?:flac|wav|wave)$/i.test(file.name)
          ? "audio"
          : undefined
      if (!kind || next[kind]) {
        setError("fileTypes")
        return
      }
      next[kind] = file
    }
    resetPreview()
    if (next.cue) {
      setShowEncoding(false)
      setEncoding(cueEncodings[0][0])
    }
    setFiles({ ...files, ...next })
  }

  const ready = preview && "tracks" in preview ? preview : null
  const completed = result && "pieces" in result ? result : null
  const pieces = completed?.pieces
  const track = result && "track" in result ? result.track : undefined
  const packing = completed?.zip === "packing"
  const busy = track !== undefined || packing

  async function split() {
    if (!ready || !files.audio || busy) return
    const request = new AbortController()
    operation.current = request
    setError(null)
    setResult({ track: 1 })
    try {
      const { splitAudio } = await import("./media")
      const outputs = await splitAudio(
        files.audio,
        ready.audio,
        ready.album,
        ready.tracks,
        request.signal,
        (current) => setResult({ track: current })
      )
      if (!request.signal.aborted) setResult({ pieces: outputs })
    } catch {
      if (!request.signal.aborted) {
        setResult(null)
        setError("splitError")
      }
    }
  }

  async function downloadZip() {
    if (!pieces || !files.audio || busy) return
    const filename = files.audio.name.replace(/\.[^.]+$/, "") + " - tracks.zip"
    if (completed?.zip instanceof Blob) {
      downloadBlob(completed.zip, filename)
      return
    }
    const request = new AbortController()
    operation.current = request
    setError(null)
    setResult({ pieces, zip: "packing" })
    try {
      const { createZip } = await import("@workspace/archive/write-zip")
      const blob = await createZip(
        pieces.map((file) => ({ path: file.name, file })),
        0,
        request.signal,
        () => {}
      )
      if (request.signal.aborted) return
      setResult({ pieces, zip: blob })
      downloadBlob(blob, filename)
    } catch {
      if (!request.signal.aborted) {
        setResult({ pieces })
        setError("zipError")
      }
    }
  }

  const number = new Intl.NumberFormat(lang)
  const status =
    files.audio && files.cue && !preview
      ? m.reading
      : track !== undefined
        ? m.splitting
            .replace("{current}", number.format(track))
            .replace("{total}", number.format(ready!.tracks.length))
        : packing
          ? m.packing
          : pieces
            ? m.ready
            : null
  const failure =
    error || (preview && "error" in preview ? preview.error : null)
  const selected = [files.audio, files.cue]
    .flatMap((file) => (file ? [file.name] : []))
    .join(" · ")

  return (
    <div
      className="grid gap-4"
      data-suppress-language-suggestion={Boolean(selected) || undefined}
    >
      <FileDropPicker
        name={selected}
        compactName
        accept=".flac,.wav,.wave,.cue"
        formats="FLAC / WAV + .CUE"
        icon={FileMusic}
        labels={m}
        onFiles={pick}
      />
      {selected && (!files.audio || !files.cue || showEncoding) && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-1 text-sm text-muted-foreground">
          {!files.audio && <span>{m.waitingAudio}</span>}
          {!files.cue && <span>{m.waitingCue}</span>}
          {showEncoding && (
            <label className="flex min-w-0 flex-wrap items-center gap-2">
              {m.cueEncoding}
              <select
                value={encoding}
                className="min-h-11 rounded-md border bg-background px-2 text-foreground"
                onChange={(event) => {
                  resetPreview()
                  setEncoding(event.currentTarget.value)
                }}
              >
                {cueEncodings.map(([id, label]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      )}
      {failure && (
        <Alert variant="destructive">
          <TriangleAlert aria-hidden="true" />
          <AlertDescription>{m[failure]}</AlertDescription>
        </Alert>
      )}
      <div
        className={
          status ? "flex flex-wrap items-center gap-2 text-sm" : "sr-only"
        }
      >
        <div role="status" className="flex items-center gap-2">
          {status && (!pieces || packing) && (
            <LoaderCircle
              aria-hidden="true"
              className="size-4 shrink-0 motion-safe:animate-spin"
            />
          )}
          {status}
        </div>
        {busy && (
          <Button type="button" variant="outline" size="sm" onClick={cancel}>
            {m.cancel}
          </Button>
        )}
      </div>
      {ready && (
        <TrackList
          album={ready.album}
          tracks={ready.tracks}
          rate={ready.audio.rate}
          format={ready.audio.format.toUpperCase()}
          pieces={pieces}
          busy={busy}
          split={() => void split()}
          downloadZip={() => void downloadZip()}
          m={m}
        />
      )}
    </div>
  )
}
