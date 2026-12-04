import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import {
  LoaderCircle,
  Play,
  Plus,
  SkipBack,
  SkipForward,
  Trash2,
  X,
} from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import { TrackArtwork } from "./track-artwork"
import { usePlayback } from "./use-playback"
import { useTrackMetadata } from "./use-track-metadata"
import type english from "./messages/en.json"

export type Messages = typeof english
type Track = { id: number; file: File }

const accept =
  "audio/*,.mp3,.wav,.flac,.aac,.m4a,.m4b,.ogg,.oga,.opus,.aif,.aiff,.aifc,.wma,.ape,.wv,.amr,.ac3,.caf,.weba"

export default function Client({ messages: m }: { messages: Messages }) {
  const playback = usePlayback()
  const input = useRef<HTMLInputElement>(null)
  const picker = useRef<HTMLDivElement>(null)
  const selectedButton = useRef<HTMLButtonElement>(null)
  const moveFocus = useRef(false)
  const nextId = useRef(0)
  const [tracks, setTracks] = useState<Track[]>([])
  const [selected, setSelected] = useState<Track | null>(null)
  const metadata = useTrackMetadata(tracks)
  const selectedTags = selected ? metadata.get(selected.file) : undefined
  const selectedTitle = selectedTags?.title ?? selected?.file.name
  const index = selected ? tracks.indexOf(selected) : -1
  const previous = tracks[index - 1]
  const next = tracks[index + 1]

  useEffect(() => {
    if (!moveFocus.current) return
    moveFocus.current = false
    const target =
      selectedButton.current ?? picker.current?.querySelector("button")
    target?.focus({ preventScroll: true })
  }, [tracks])

  function select(track: Track, autoplay = true) {
    setSelected(track)
    playback.open(track, autoplay)
  }

  function add(files: File[]) {
    if (!files.length) return
    const added = files.map((file) => ({ file, id: nextId.current++ }))
    setTracks((current) => [...current, ...added])
    if (!selected) {
      moveFocus.current = true
      select(added[0]!, false)
    }
  }

  function clear() {
    moveFocus.current = true
    playback.clear()
    setTracks([])
    setSelected(null)
  }

  function remove(track: Track) {
    moveFocus.current = true
    if (tracks.length === 1) {
      clear()
      return
    }
    if (track === selected) {
      const replacement = (next ?? previous)!
      select(replacement, !playback.audio.current!.paused)
    }
    setTracks((current) => current.filter((entry) => entry !== track))
  }

  return (
    <>
      {!selected && (
        <div ref={picker}>
          <FileDropPicker
            name=""
            accept={accept}
            formats="MP3, WAV, FLAC, M4A, OGG, Opus, AIFF, WMA, APE, WV"
            labels={{
              chooseFile: m.chooseFiles,
              changeFile: m.addFiles,
              dropHint: m.dropFiles,
              privacy: m.privacy,
            }}
            onFiles={add}
          />
        </div>
      )}

      <div
        hidden={!selected}
        onDragOver={(event) => {
          if (!event.dataTransfer.types.includes("Files")) return
          event.preventDefault()
          event.dataTransfer.dropEffect = "copy"
        }}
        onDrop={(event) => {
          event.preventDefault()
          add(Array.from(event.dataTransfer.files))
        }}
      >
        <ToolPanelCard>
          <ToolPanelCardContent padding="none">
            <div className="grid min-w-0 gap-4 border-b bg-muted/20 p-4 sm:p-5">
              <div className="flex min-w-0 items-center gap-3">
                <TrackArtwork key={selected?.id} file={selected?.file} />
                <div
                  className="min-w-0 flex-1 wrap-anywhere"
                  title={selected?.file.name}
                >
                  <h2 className="font-semibold">
                    <bdi>{selectedTitle}</bdi>
                  </h2>
                  {selectedTags?.artist && (
                    <p className="text-sm text-muted-foreground">
                      <bdi>{selectedTags.artist}</bdi>
                    </p>
                  )}
                </div>
                <div className="flex shrink-0 gap-1" dir="ltr">
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="size-11"
                    disabled={!previous}
                    aria-label={m.previous}
                    title={m.previous}
                    onClick={() => previous && select(previous)}
                  >
                    <SkipBack aria-hidden="true" />
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="size-11"
                    disabled={!next}
                    aria-label={m.next}
                    title={m.next}
                    onClick={() => next && select(next)}
                  >
                    <SkipForward aria-hidden="true" />
                  </Button>
                </div>
              </div>
              {/* oxlint-disable-next-line jsx-a11y/media-has-caption */}
              <audio
                ref={playback.audio}
                controls
                preload="metadata"
                aria-label={selectedTitle}
                className={cn(
                  "h-12 w-full scheme-light dark:scheme-dark",
                  playback.status ? "hidden" : "block"
                )}
                onError={() => void playback.onError()}
                onEnded={() => next && select(next)}
                onPlay={() => playback.setPlaybackIntent(true)}
                onPause={() => playback.setPlaybackIntent(false)}
              />
              {playback.status === "preparing" && (
                <p
                  role="status"
                  className="flex min-h-12 items-center gap-2 text-sm text-muted-foreground"
                >
                  <LoaderCircle
                    aria-hidden="true"
                    className="size-4 shrink-0 motion-safe:animate-spin"
                  />
                  {m.preparing}
                </p>
              )}
              {playback.status === "failed" && (
                <p
                  role="alert"
                  className="flex min-h-12 items-center text-sm text-destructive"
                >
                  {m.playbackFailed}
                </p>
              )}
            </div>
            <div className="min-w-0 px-4 pt-4 pb-3 sm:px-5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-medium">{m.queue}</h3>
                <div className="flex flex-wrap gap-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="min-h-11 sm:min-h-8"
                    onClick={() => input.current?.click()}
                  >
                    <Plus data-icon="inline-start" aria-hidden="true" />
                    {m.addFiles}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-11 sm:size-8"
                    aria-label={m.clearQueue}
                    title={m.clearQueue}
                    onClick={clear}
                  >
                    <Trash2 aria-hidden="true" />
                  </Button>
                </div>
              </div>
              <ul className="grid gap-1">
                {tracks.map((track) => {
                  const tags = metadata.get(track.file)
                  const title = tags?.title ?? track.file.name
                  return (
                    <li
                      key={track.id}
                      className={cn(
                        "flex min-w-0 items-center gap-1 rounded-md",
                        track === selected && "bg-muted"
                      )}
                    >
                      <button
                        ref={track === selected ? selectedButton : undefined}
                        type="button"
                        aria-current={track === selected ? "true" : undefined}
                        className="flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-md px-3 py-2 text-start text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
                        title={track.file.name}
                        onClick={() => select(track)}
                      >
                        <Play
                          aria-hidden="true"
                          className="size-4 shrink-0 text-muted-foreground"
                        />
                        <span className="grid min-w-0 gap-0.5 wrap-anywhere">
                          <bdi>{title}</bdi>
                          {tags?.artist && (
                            <bdi className="text-xs text-muted-foreground">
                              {tags.artist}
                            </bdi>
                          )}
                        </span>
                      </button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-11 shrink-0 text-muted-foreground"
                        aria-label={m.removeFile.replace(
                          "{name}",
                          () => `\u2068${title}\u2069`
                        )}
                        onClick={() => remove(track)}
                      >
                        <X aria-hidden="true" />
                      </Button>
                    </li>
                  )
                })}
              </ul>
              <input
                ref={input}
                type="file"
                accept={accept}
                multiple
                className="hidden"
                onChange={(event) => {
                  add(Array.from(event.currentTarget.files ?? []))
                  event.currentTarget.value = ""
                }}
              />
            </div>
          </ToolPanelCardContent>
        </ToolPanelCard>
      </div>
    </>
  )
}
