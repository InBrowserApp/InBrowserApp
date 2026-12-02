import { useId, useMemo, useState } from "react"
import {
  clock,
  decodeFile,
  parseSrtOrVtt,
  plainText,
  SubtitleError,
} from "@workspace/subtitles"
import type { Cue } from "@workspace/subtitles"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { ArrowLeftRight, Captions, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { bilingualSrt, mergeSubtitles } from "./merge"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type Side = "top" | "bottom"
type Selection = { file: File } & (
  | { status: "reading" }
  | { status: "ready"; cues: Cue[] }
  | { status: "error"; message: "invalid" | "encoding" }
)

const previewLimit = 40
const sides = ["top", "bottom"] as const
const accept = ".srt,.vtt,application/x-subrip,text/vtt"

export default function BilingualSubtitleMerger({
  language,
  messages: m,
}: {
  language: string
  messages: Messages
}) {
  const [tracks, setTracks] = useState<Partial<Record<Side, Selection>>>({})
  const { top, bottom } = tracks
  const preview = useMemo(
    () =>
      top?.status === "ready" && bottom?.status === "ready"
        ? mergeSubtitles(top.cues, bottom.cues)
        : undefined,
    [top, bottom]
  )
  const number = new Intl.NumberFormat(language)

  async function choose(side: Side, file: File) {
    const pending: Selection = { file, status: "reading" }
    setTracks((current) => ({ ...current, [side]: pending }))
    let next: Selection
    try {
      const cues = parseSrtOrVtt(decodeFile(await file.arrayBuffer()))
      next = { file, status: "ready", cues }
    } catch (error) {
      next = {
        file,
        status: "error",
        message:
          error instanceof SubtitleError && error.code === "encodingError"
            ? "encoding"
            : "invalid",
      }
    }
    setTracks((current) =>
      current[side] === pending ? { ...current, [side]: next } : current
    )
  }

  function swap() {
    setTracks(({ top, bottom }) => ({ top: bottom, bottom: top }))
  }

  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={Boolean(top || bottom) || undefined}
    >
      <div className="grid min-w-0 items-start gap-4 sm:grid-cols-2">
        {sides.map((side) => (
          <SubtitleFile
            key={side}
            side={side}
            selection={tracks[side]}
            messages={m}
            onFile={(file) => void choose(side, file)}
          />
        ))}
      </div>
      <p className="text-center text-xs text-muted-foreground">{m.privacy}</p>
      <p role="status" className="sr-only">
        {preview ? m.ready : ""}
      </p>
      {preview && (
        <Preview cues={preview} number={number} messages={m} onSwap={swap} />
      )}
    </div>
  )
}

function SubtitleFile({
  side,
  selection,
  messages: m,
  onFile,
}: {
  side: Side
  selection?: Selection
  messages: Messages
  onFile: (file: File) => void
}) {
  const label = useId()
  const top = side === "top"
  return (
    <section aria-labelledby={label} className="grid min-w-0 gap-2">
      <h2 id={label} className="font-heading font-medium">
        {m[side]}
      </h2>
      <FileDropPicker
        name={selection?.file.name ?? ""}
        compactName
        accept={accept}
        formats="SRT · WebVTT"
        icon={Captions}
        labels={{
          chooseFile: top ? m.chooseTop : m.chooseBottom,
          changeFile: top ? m.changeTop : m.changeBottom,
          dropHint: m.dropHint,
        }}
        onFile={onFile}
      />
      {selection?.status === "reading" && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.reading}
        </p>
      )}
      {selection?.status === "error" && (
        <Alert variant="destructive">
          <AlertDescription>{m[selection.message]}</AlertDescription>
        </Alert>
      )}
    </section>
  )
}

function Preview({
  cues,
  number,
  messages: m,
  onSwap,
}: {
  cues: ReturnType<typeof mergeSubtitles>
  number: Intl.NumberFormat
  messages: Messages
  onSwap: () => void
}) {
  const title = useId()
  function download() {
    downloadBlob(
      new Blob([bilingualSrt(cues)], { type: "text/plain;charset=utf-8" }),
      "bilingual-subtitles.srt"
    )
  }

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id={title} className="font-heading font-medium">
              {m.preview}
            </h2>
            <dl className="flex gap-2 text-xs text-muted-foreground">
              <dt>{m.cues}</dt>
              <dd>{number.format(cues.length)}</dd>
            </dl>
          </div>
          <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap">
            <Button
              type="button"
              variant="outline"
              className="h-auto min-h-11 min-w-0 px-2 whitespace-normal sm:px-3"
              onClick={onSwap}
            >
              <ArrowLeftRight
                data-icon="inline-start"
                className="rotate-90"
                aria-hidden="true"
              />
              {m.swap}
            </Button>
            <Button
              type="button"
              className="h-auto min-h-11 min-w-0 px-2 whitespace-normal sm:px-3"
              onClick={download}
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              {m.download}
            </Button>
          </div>
        </div>
        {!cues.some(({ top, bottom }) => top && bottom) && (
          <Alert>
            <AlertDescription>{m.noOverlap}</AlertDescription>
          </Alert>
        )}
        <div
          role="region"
          aria-labelledby={title}
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard users can scroll the preview.
          tabIndex={0}
          className="max-h-96 overflow-y-auto rounded-lg border focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <ol className="divide-y">
            {cues.slice(0, previewLimit).map((cue) => (
              <li key={cue.start} className="grid gap-1.5 px-3 py-2.5">
                <p className="font-mono text-xs text-muted-foreground">
                  <bdi dir="ltr">
                    {clock(cue.start)} – {clock(cue.end)}
                  </bdi>
                </p>
                {sides.map(
                  (side) =>
                    cue[side] && (
                      <p
                        key={side}
                        dir="auto"
                        className="text-sm wrap-anywhere whitespace-pre-wrap"
                      >
                        {plainText(cue[side])}
                      </p>
                    )
                )}
              </li>
            ))}
          </ol>
        </div>
        {cues.length > previewLimit && (
          <p className="text-xs text-muted-foreground">{m.previewLimit}</p>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
