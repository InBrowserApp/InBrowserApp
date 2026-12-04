import { useEffect, useRef, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { Button } from "@workspace/ui/components/ui/button"
import { FileMusic, Pause, Play, Square, Upload } from "@workspace/ui/icons"
import type { AlphaTabApi, model } from "@coderline/alphatab"
import type English from "./messages/en.json"
import "./score.css"

const extensions = [".gp", ".gpx", ".gp5", ".gp4", ".gp3"]

export default function GuitarProViewer({
  messages: m,
  language,
}: {
  messages: typeof English
  language: string
}) {
  const [file, setFile] = useState<File | null>(null)
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">(
    "idle"
  )
  const [audio, setAudio] = useState<"loading" | "ready" | "error">("loading")
  const [tracks, setTracks] = useState<model.Track[]>([])
  const [track, setTrack] = useState(0)
  const [playing, setPlaying] = useState(false)
  const preview = useRef<HTMLDivElement>(null)
  const host = useRef<HTMLDivElement>(null)
  const player = useRef<AlphaTabApi>(null)
  const request = useRef(0)

  function open(next: File | null) {
    request.current++
    setFile(next)
    setStatus(next ? "loading" : "idle")
    setAudio("loading")
    setTracks([])
    setTrack(0)
    setPlaying(false)
  }

  async function openExample() {
    const id = ++request.current
    try {
      const { default: url } = await import("./assets/evening-riff.gp?url")
      const response = await fetch(url)
      if (!response.ok) throw new Error("Could not open example")
      const blob = await response.blob()
      if (id === request.current) open(new File([blob], "evening-riff.gp"))
    } catch {
      if (id === request.current) setStatus("error")
    }
  }

  useEffect(() => {
    if (!file) return
    let cancelled = false
    let api: AlphaTabApi | undefined

    async function load(source: File) {
      try {
        const [{ createPlayer, playingState }, data] = await Promise.all([
          import("./player"),
          source.arrayBuffer(),
        ])
        if (cancelled) return
        const view = createPlayer(host.current!, preview.current!)
        api = view
        player.current = view

        view.scoreLoaded.on((score) => setTracks(score.tracks))
        view.renderFinished.on(() => setStatus("ready"))
        view.playerReady.on(() => setAudio("ready"))
        view.playerStateChanged.on(({ state }) =>
          setPlaying(state === playingState)
        )
        view.renderer.error.on(() => setStatus("error"))
        view.error.on(() => {
          if (view.score) setAudio("error")
          else setStatus("error")
        })
        if (!view.load(new Uint8Array(data), [0])) setStatus("error")
      } catch {
        if (!cancelled) setStatus("error")
      }
    }

    void load(file)
    return () => {
      cancelled = true
      api?.destroy()
      player.current = null
    }
  }, [file])

  const ToggleIcon = playing ? Pause : Play
  return (
    <DocumentWorkspace
      tool="guitar-pro-viewer"
      file={file}
      onFile={open}
      accept={extensions.join(",")}
      active={status === "ready"}
      fitContent
      lang={language}
      messages={m}
      renderEmpty={(chooseFile) => (
        <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
          <FileMusic
            className="size-8 text-muted-foreground"
            aria-hidden="true"
          />
          <div className="space-y-1 text-sm text-muted-foreground">
            <p>{m.dropHint}</p>
            <p>
              <bdi>{extensions.join(" · ")}</bdi>
            </p>
          </div>
          <div className="mt-1 flex flex-wrap justify-center gap-2">
            <Button
              data-file-open
              type="button"
              className="min-h-11"
              onClick={chooseFile}
            >
              <Upload data-icon="inline-start" aria-hidden="true" />
              {m.open}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              onClick={() => void openExample()}
            >
              {m.example}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">{m.privacy}</p>
        </div>
      )}
    >
      {status === "loading" && (
        <p role="status" className="p-4 text-sm text-muted-foreground">
          {m.loading}
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="p-4 text-sm text-destructive">
          {m.invalidScore}
        </p>
      )}
      {status === "ready" && (
        <div className="flex shrink-0 flex-wrap items-center gap-2 border-b px-3 py-2">
          <Button
            type="button"
            disabled={audio !== "ready"}
            onClick={() => player.current?.playPause()}
          >
            <ToggleIcon data-icon="inline-start" aria-hidden="true" />
            {playing ? m.pause : m.play}
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={audio !== "ready"}
            onClick={() => player.current?.stop()}
          >
            <Square data-icon="inline-start" aria-hidden="true" />
            {m.stop}
          </Button>
          {tracks.length > 1 && (
            <label className="flex min-w-0 items-center gap-2 text-sm">
              {m.track}
              <select
                className="h-9 max-w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm"
                value={track}
                onChange={(event) => {
                  const index = Number(event.currentTarget.value)
                  setTrack(index)
                  player.current?.renderTracks([tracks[index]!])
                }}
              >
                {tracks.map(({ name, index }) => (
                  <option key={index} value={index}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
          )}
          {audio !== "ready" && (
            <p className="text-sm text-muted-foreground" role="status">
              {audio === "loading" ? m.loadingAudio : m.audioError}
            </p>
          )}
        </div>
      )}
      <div
        hidden={status === "idle" || status === "error"}
        className="max-h-[70vh] min-h-0 flex-1 overflow-auto bg-white p-2 text-black group-data-[focus]/workspace:max-h-none sm:p-4"
        dir="ltr"
        ref={preview}
        role="region"
        aria-label={m.preview}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Enable keyboard scrolling in the score.
        tabIndex={0}
      >
        <div ref={host} className="guitar-pro-score" />
      </div>
    </DocumentWorkspace>
  )
}
