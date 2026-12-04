import { useEffect, useRef, useState } from "react"
import {
  isCueFile,
  listCueFilenames,
  MissingCueFiles,
  openCueAudio,
} from "@workspace/disc-image"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Disc3, Play } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import type english from "./messages/en.json"

export type Messages = typeof english
type Disc = Extract<Awaited<ReturnType<typeof openCueAudio>>, { kind: "ready" }>
type Result =
  | { kind: "ready"; disc: Disc; id: number }
  | { kind: "prompt" | "error"; message: string }

function mergeFiles(current: File[], incoming: File[]) {
  if (current.some(isCueFile) && incoming.some(isCueFile)) return incoming
  const key = (file: File) => file.name.normalize("NFC").toLowerCase()
  const replaced = new Set(incoming.map(key))
  return [...current.filter((file) => !replaced.has(key(file))), ...incoming]
}

function formatTime(seconds: number) {
  const whole = Math.floor(seconds)
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`
}

export default function Client({
  messages,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const selection = useRef({ files: [] as File[], id: 0 })
  const [result, setResult] = useState<Result | null>(null)
  const [imageName, setImageName] = useState("")
  const [unsupported, setUnsupported] = useState(false)

  async function load(incoming: File[]) {
    const compatible = incoming.filter((file) =>
      /\.(cue|bin)$/i.test(file.name)
    )
    setUnsupported(!compatible.length)
    if (!compatible.length) return
    const selected =
      result?.kind === "ready"
        ? compatible
        : mergeFiles(selection.current.files, compatible)
    const request = { files: selected, id: selection.current.id + 1 }
    selection.current = request
    setResult(null)
    const [cue, extra] = selected.filter(isCueFile)
    setImageName(cue?.name ?? selected[0]?.name ?? "")
    if (extra) {
      setResult({ kind: "error", message: messages.oneDisc })
      return
    }
    if (!cue) {
      setResult({ kind: "prompt", message: messages.missingCue })
      return
    }

    let next: Result
    try {
      const disc = await openCueAudio(
        selected.filter((file) => file !== cue),
        cue
      )
      next =
        disc.kind === "ready"
          ? { kind: "ready", disc, id: request.id }
          : { kind: "error", message: messages[disc.kind] }
    } catch (error) {
      next =
        error instanceof MissingCueFiles
          ? {
              kind: "prompt",
              message: messages.missingFiles.replace("{files}", () =>
                listCueFilenames(error.filenames, lang)
              ),
            }
          : { kind: "error", message: messages.invalidImage }
    }
    if (selection.current === request) setResult(next)
  }

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={
          result?.kind === "ready"
            ? (result.disc.title ?? imageName)
            : imageName
        }
        compactName
        accept=".cue,.bin"
        formats=".cue + .bin"
        icon={Disc3}
        labels={{
          chooseFile: messages.chooseFiles,
          changeFile:
            result?.kind === "prompt"
              ? messages.addFiles
              : messages.openAnother,
          dropHint: messages.dropFiles,
          privacy: imageName ? undefined : messages.privacy,
        }}
        onFiles={(incoming) => void load(incoming)}
      />
      {result?.kind === "ready" && (
        <DiscPlayer
          key={result.id}
          disc={result.disc}
          name={imageName}
          messages={messages}
        />
      )}
      {unsupported && (
        <p role="alert" className="text-sm text-destructive">
          {messages.unsupportedFile}
        </p>
      )}
      {(result?.kind === "prompt" || result?.kind === "error") && (
        <p
          role={result.kind === "error" ? "alert" : "status"}
          className={cn(
            "rounded-lg border px-4 py-3 text-sm wrap-anywhere",
            result.kind === "error" && "text-destructive"
          )}
        >
          {result.message}
        </p>
      )}
    </div>
  )
}

function DiscPlayer({
  disc,
  name,
  messages,
}: {
  disc: Disc
  name: string
  messages: Messages
}) {
  const audio = useRef<HTMLAudioElement>(null)
  const [index, setIndex] = useState(0)
  const [failed, setFailed] = useState(false)
  const track = disc.tracks[index]!

  useEffect(() => {
    const media = audio.current!
    const url = URL.createObjectURL(disc.tracks[0]!.wave())
    media.src = url
    return () => {
      URL.revokeObjectURL(media.src)
      media.removeAttribute("src")
      media.load()
    }
  }, [disc])

  function play(next: number) {
    const media = audio.current!
    setFailed(false)
    if (next !== index || media.error) {
      const previous = media.src
      media.src = URL.createObjectURL(disc.tracks[next]!.wave())
      URL.revokeObjectURL(previous)
      setIndex(next)
    }
    void media.play().catch((error: unknown) => {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setFailed(true)
      }
    })
  }

  function titleFor(entry: Disc["tracks"][number]) {
    return (
      entry.title ??
      messages.untitledTrack.replace(
        "{number}",
        String(entry.number).padStart(2, "0")
      )
    )
  }

  return (
    <ToolPanelCard>
      <ToolPanelCardContent padding="none">
        <div className="grid gap-4 border-b bg-muted/20 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-muted">
              <Disc3
                aria-hidden="true"
                className="size-6 text-muted-foreground"
              />
            </div>
            <div className="min-w-0 wrap-anywhere">
              <h2 className="font-semibold">
                <bdi>{titleFor(track)}</bdi>
              </h2>
              <p className="text-sm text-muted-foreground">
                <bdi>
                  {track.performer ?? disc.performer ?? disc.title ?? name}
                </bdi>
              </p>
            </div>
          </div>
          {/* oxlint-disable-next-line jsx-a11y/media-has-caption */}
          <audio
            ref={audio}
            controls
            preload="metadata"
            aria-label={titleFor(track)}
            className="block h-12 w-full scheme-light dark:scheme-dark"
            onEnded={() => {
              if (index + 1 < disc.tracks.length) play(index + 1)
            }}
            onPlay={() => setFailed(false)}
            onError={() => setFailed(true)}
          />
          {failed && (
            <p role="alert" className="text-sm text-destructive">
              {messages.playbackError}
            </p>
          )}
        </div>

        <div className="px-4 pt-4 pb-3 sm:px-5">
          <h3 className="mb-2 text-sm font-medium text-muted-foreground">
            {messages.tracks}
          </h3>
          <ul className="grid gap-1">
            {disc.tracks.map((entry, position) => (
              <li key={position} className="min-w-0">
                <button
                  type="button"
                  aria-current={position === index ? "true" : undefined}
                  onClick={() => play(position)}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-3 rounded-md px-3 py-2 text-start text-sm transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring",
                    position === index && "bg-muted"
                  )}
                >
                  <bdi
                    aria-hidden="true"
                    className="w-6 shrink-0 text-center text-muted-foreground tabular-nums"
                  >
                    {String(entry.number).padStart(2, "0")}
                  </bdi>
                  <span className="min-w-0 flex-1 wrap-anywhere">
                    <bdi className="block font-medium">{titleFor(entry)}</bdi>
                    {entry.performer && (
                      <bdi className="block text-xs text-muted-foreground">
                        {entry.performer}
                      </bdi>
                    )}
                  </span>
                  <bdi className="shrink-0 text-muted-foreground tabular-nums">
                    {formatTime(entry.duration)}
                  </bdi>
                  <Play aria-hidden="true" className="size-4 shrink-0" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
