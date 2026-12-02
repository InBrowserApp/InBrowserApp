import { useId, useMemo, useRef, useState } from "react"
import {
  clock,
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
import { Button } from "@workspace/ui/components/ui/button"
import { Field, FieldLabel } from "@workspace/ui/components/ui/field"
import { Input } from "@workspace/ui/components/ui/input"
import { Captions, Clock3, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { initialPoints, makeCorrection, referenceCue } from "./sync"
import type { SyncPoints } from "./sync"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type TimedDocument = ReturnType<typeof readTimedSubtitle>
type Result = ReturnType<typeof retimeSubtitle>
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
  const hint = useId()
  const adjusted = useMemo(() => {
    const correction = makeCorrection(points, language)
    if ("problem" in correction) return correction
    try {
      const result = retimeSubtitle(document, correction.project)
      return result.cues.length ? result : { problem: "noCues" as const }
    } catch {
      return { problem: "rangeError" as const }
    }
  }, [document, language, points])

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
                      className="mb-2 truncate border-s-2 ps-2 text-xs text-muted-foreground"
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
          {"problem" in adjusted &&
            (adjusted.problem === "addTimes" ? (
              <p className="text-sm text-muted-foreground">{m.addTimes}</p>
            ) : (
              <Alert variant="destructive">
                <AlertDescription>{m[adjusted.problem]}</AlertDescription>
              </Alert>
            ))}
        </ToolPanelCardContent>
      </ToolPanelCard>
      <p role="status" className="sr-only">
        {"output" in adjusted ? m.ready : ""}
      </p>
      {"output" in adjusted && (
        <Preview
          result={adjusted}
          format={document.format}
          name={name}
          messages={m}
        />
      )}
    </>
  )
}

function Preview({
  result,
  format,
  name,
  messages: m,
}: {
  result: Result
  format: TimedDocument["format"]
  name: string
  messages: Messages
}) {
  const { cues, output, clipped } = result
  const omitted = cues.length > 4
  const preview = omitted ? [...cues.slice(0, 2), ...cues.slice(-2)] : cues
  function download() {
    const mime =
      format === "vtt" ? "text/vtt;charset=utf-8" : "text/plain;charset=utf-8"
    const basename = name.replace(/\.[^.]+$/, "") || "subtitles"
    downloadBlob(
      new Blob([output], { type: mime }),
      `${basename}-synced.${format}`
    )
  }

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading font-medium">{m.preview}</h2>
          <Button type="button" className="min-h-11" onClick={download}>
            <Download data-icon="inline-start" aria-hidden="true" />
            {m.download.replace(
              "{format}",
              format === "vtt" ? "WebVTT" : "SRT"
            )}
          </Button>
        </div>
        {clipped && (
          <Alert>
            <AlertDescription>{m.clipped}</AlertDescription>
          </Alert>
        )}
        <ol className="divide-y rounded-lg border">
          {preview.map(({ source, start, end }, index) => (
            <li key={index} className="grid gap-2 px-3 py-2.5">
              <p dir="auto" className="line-clamp-2 text-sm wrap-anywhere">
                {plainText(source.text)}
              </p>
              <dl className="grid gap-2 text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-muted-foreground">{m.before}</dt>
                  <dd className="font-mono wrap-anywhere">
                    <bdi dir="ltr">
                      {clock(source.start)} – {clock(source.end)}
                    </bdi>
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">{m.after}</dt>
                  <dd className="font-mono wrap-anywhere">
                    <bdi dir="ltr">
                      {clock(start)} – {clock(end)}
                    </bdi>
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
        {omitted && (
          <p className="text-xs text-muted-foreground">{m.previewLimit}</p>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
