import { useEffect, useId, useMemo, useRef, useState } from "react"
import { flushSync } from "react-dom"
import {
  decodeFile,
  plainText,
  readTimedSubtitle,
  retimeSubtitle,
  SubtitleError,
} from "@workspace/subtitles"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Field, FieldLabel } from "@workspace/ui/components/ui/field"
import { Input } from "@workspace/ui/components/ui/input"
import { Captions, Clock3 } from "@workspace/ui/icons"
import { TimingPreview } from "./preview"
import { initialPoints, makeCorrection, referenceCue } from "./sync"
import type { SyncPoints } from "./sync"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type TimedDocument = ReturnType<typeof readTimedSubtitle>
type Source = { id: number; file: File } & (
  | { status: "reading" }
  | { status: "error"; message: "invalid" | "encoding" }
  | { status: "ready"; document: TimedDocument }
)

const positions = ["first", "second"] as const
const fields = ["subtitleTime", "videoTime"] as const

export default function SubtitleDriftFixer({
  language,
  messages: m,
}: {
  language: string
  messages: Messages
}) {
  const [source, setSource] = useState<Source>()
  const revision = useRef(0)

  async function choose(file: File) {
    const id = ++revision.current
    setSource({ id, file, status: "reading" })
    let selected: Source
    try {
      const document = readTimedSubtitle(decodeFile(await file.arrayBuffer()))
      selected = { id, file, status: "ready", document }
    } catch (error) {
      selected = {
        id,
        file,
        status: "error",
        message:
          error instanceof SubtitleError && error.code === "encodingError"
            ? "encoding"
            : "invalid",
      }
    }
    if (revision.current === id) setSource(selected)
  }

  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={Boolean(source) || undefined}
    >
      <FileDropPicker
        name={source?.file.name ?? ""}
        compactName
        accept=".srt,.vtt,application/x-subrip,text/vtt"
        formats="SRT · WebVTT"
        icon={Captions}
        labels={m}
        onFile={(file) => void choose(file)}
      />
      {source?.status === "reading" && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.reading}
        </p>
      )}
      {source?.status === "error" && (
        <Alert variant="destructive">
          <AlertDescription>{m[source.message]}</AlertDescription>
        </Alert>
      )}
      {source?.status === "ready" && (
        <Editor
          key={source.id}
          document={source.document}
          name={source.file.name}
          language={language}
          messages={m}
        />
      )}
    </div>
  )
}

function Editor({
  document,
  name,
  language,
  messages: m,
}: {
  document: TimedDocument
  name: string
  language: string
  messages: Messages
}) {
  const [points, setPoints] = useState<SyncPoints>(() =>
    initialPoints(document.cues)
  )
  const [settledPoints, setSettledPoints] = useState(points)
  const hint = useId()

  useEffect(() => {
    const timer = window.setTimeout(() => setSettledPoints(points), 300)
    return () => window.clearTimeout(timer)
  }, [points])

  const calculation = useMemo(() => {
    const correction = makeCorrection(settledPoints, language)
    if ("problem" in correction) return correction
    try {
      const result = retimeSubtitle(document, correction.project)
      return result.cues.length ? result : { problem: "noCues" as const }
    } catch {
      return { problem: "rangeError" as const }
    }
  }, [document, language, settledPoints])
  const adjusted = points === settledPoints ? calculation : undefined
  const problem =
    adjusted && "problem" in adjusted ? adjusted.problem : undefined
  const result = adjusted && "output" in adjusted ? adjusted : undefined

  return (
    <>
      <ToolPanelCard>
        <ToolPanelCardContent className="gap-4">
          <p id={hint} className="text-sm text-muted-foreground">
            {m.timeHint}
          </p>
          <div className="grid min-w-0 gap-4 sm:grid-cols-2">
            {positions.map((position) => {
              const reference = referenceCue(
                document.cues,
                points[position].subtitleTime,
                language
              )
              const caption = reference ? plainText(reference.text) : ""
              return (
                <fieldset key={position} className="min-w-0">
                  <legend className="mb-2 flex items-center gap-2 font-heading font-medium">
                    <Clock3
                      aria-hidden="true"
                      className="size-4 text-muted-foreground"
                    />
                    {m[position]}
                  </legend>
                  {caption && (
                    <p
                      dir="auto"
                      className="mb-2 line-clamp-2 border-s-2 ps-2 text-xs wrap-anywhere text-muted-foreground"
                      title={caption}
                    >
                      {caption}
                    </p>
                  )}
                  <div className="grid min-w-0 grid-cols-2 items-end gap-3">
                    {fields.map((field) => {
                      const id = `${hint}-${position}-${field}`
                      return (
                        <Field key={field} className="min-w-0 gap-1.5">
                          <FieldLabel
                            htmlFor={id}
                            className="text-xs sm:text-sm"
                          >
                            {m[field]}
                          </FieldLabel>
                          <Input
                            id={id}
                            dir="ltr"
                            autoComplete="off"
                            spellCheck={false}
                            placeholder="00:00:00.000"
                            aria-describedby={hint}
                            value={points[position][field]}
                            className="min-h-11 px-2 font-mono text-sm"
                            onBlur={() => setSettledPoints(points)}
                            onKeyDown={(event) => {
                              if (
                                event.key === "Tab" &&
                                !event.shiftKey &&
                                position === "second" &&
                                field === "videoTime" &&
                                points !== settledPoints
                              )
                                flushSync(() => setSettledPoints(points))
                            }}
                            onChange={(event) => {
                              const value = event.currentTarget.value
                              setPoints((current) => ({
                                ...current,
                                [position]: {
                                  ...current[position],
                                  [field]: value,
                                },
                              }))
                            }}
                          />
                        </Field>
                      )
                    })}
                  </div>
                </fieldset>
              )
            })}
          </div>
          <p
            role="status"
            className={problem ? "text-sm text-muted-foreground" : "sr-only"}
          >
            {problem ? m[problem] : result ? m.ready : ""}
          </p>
        </ToolPanelCardContent>
      </ToolPanelCard>
      {result && (
        <TimingPreview
          result={result}
          format={document.format}
          name={name}
          messages={m}
        />
      )}
    </>
  )
}
