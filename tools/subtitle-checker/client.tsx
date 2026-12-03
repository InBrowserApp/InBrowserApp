import { useId, useRef, useState } from "react"
import { decodeFile } from "@workspace/subtitles"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Field, FieldLabel } from "@workspace/ui/components/ui/field"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Captions } from "@workspace/ui/icons"
import { checkSubtitles, defaultLimits } from "./core/check"
import { QualityReport } from "./report"
import type { Limits } from "./core/check"
import type english from "./messages/en.json"

type Messages = typeof english

const fields = [
  { key: "speed", min: 0.1, step: 0.1 },
  { key: "lineLength", min: 1, step: 1 },
  { key: "minDuration", min: 0.001, step: 0.001 },
  { key: "maxDuration", min: 0.001, step: 0.001 },
] as const

const example = `1
00:00:01,000 --> 00:00:03,000
Let's start with a quick recap.

2
00:00:02,750 --> 00:00:03,400
You'll find the full interview and the production notes in the archive.

3
00:00:05,000 --> 00:00:08,000
See you next week.
`

export default function SubtitleChecker({
  language,
  messages: m,
}: {
  language: string
  messages: Messages
}) {
  const id = useId()
  const [text, setText] = useState("")
  const [name, setName] = useState("")
  const [reading, setReading] = useState(false)
  const [error, setError] = useState<"readError" | "invalidLimits">()
  const [report, setReport] = useState<ReturnType<typeof checkSubtitles>>()
  const revision = useRef(0)

  function replaceText(text: string, name = "") {
    revision.current++
    setReading(false)
    setError(undefined)
    setReport(undefined)
    setText(text)
    setName(name)
  }

  async function openFile(file: File) {
    const request = ++revision.current
    setReading(true)
    setError(undefined)
    setReport(undefined)
    try {
      const bytes = await file.arrayBuffer()
      if (revision.current === request)
        replaceText(decodeFile(bytes), file.name)
    } catch {
      if (revision.current === request) {
        setReading(false)
        setError("readError")
      }
    }
  }

  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={Boolean(text) || undefined}
    >
      <form
        noValidate
        className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
        onSubmit={(event) => {
          event.preventDefault()
          const form = new FormData(event.currentTarget)
          const limits: Limits = {
            speed: Number(form.get("speed")),
            lineLength: Number(form.get("lineLength")),
            minDuration: Number(form.get("minDuration")),
            maxDuration: Number(form.get("maxDuration")),
          }
          if (
            !Object.values(limits).every(
              (limit) => Number.isFinite(limit) && limit > 0
            ) ||
            !Number.isInteger(limits.lineLength) ||
            limits.minDuration > limits.maxDuration
          ) {
            setError("invalidLimits")
            return
          }
          setError(undefined)
          setReport(checkSubtitles(text, limits))
        }}
      >
        <div className="grid min-w-0 content-start gap-4">
          <FileDropPicker
            name={name}
            compactName
            accept=".srt,.vtt,application/x-subrip,text/vtt"
            formats="SRT · WebVTT"
            icon={Captions}
            labels={{
              chooseFile: m.choose,
              changeFile: m.replace,
              dropHint: m.drop,
            }}
            onFile={(file) => void openFile(file)}
          />
          {reading && (
            <p role="status" className="text-sm text-muted-foreground">
              {m.reading}
            </p>
          )}
          {error === "readError" && (
            <Alert variant="destructive">
              <AlertDescription>{m.readError}</AlertDescription>
            </Alert>
          )}
          <ToolPanelCard>
            <ToolPanelCardContent className="gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <FieldLabel htmlFor={id}>{m.input}</FieldLabel>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => replaceText(example)}
                >
                  {m.sample}
                </Button>
              </div>
              <Textarea
                id={id}
                value={text}
                onChange={(event) =>
                  replaceText(event.currentTarget.value, name)
                }
                rows={7}
                spellCheck={false}
                autoComplete="off"
                dir="ltr"
                className="field-sizing-fixed min-h-32 resize-y font-mono"
              />
            </ToolPanelCardContent>
          </ToolPanelCard>
        </div>

        <ToolPanelCard className="h-auto self-start">
          <ToolPanelCardContent className="gap-5">
            <fieldset className="grid min-w-0 grid-cols-1 gap-4 min-[400px]:grid-cols-2">
              <legend className="mb-4 font-heading font-semibold">
                {m.limits}
              </legend>
              {fields.map(({ key, min, step }) => (
                <Field key={key} className="min-w-0 justify-end gap-1.5">
                  <FieldLabel htmlFor={`${id}-${key}`}>{m[key]}</FieldLabel>
                  <Input
                    id={`${id}-${key}`}
                    name={key}
                    type="number"
                    step={step}
                    min={min}
                    required
                    defaultValue={defaultLimits[key]}
                    className="min-h-10 font-mono tabular-nums"
                    onChange={() => {
                      setReport(undefined)
                      if (error === "invalidLimits") setError(undefined)
                    }}
                  />
                </Field>
              ))}
            </fieldset>
            {error === "invalidLimits" && (
              <Alert variant="destructive">
                <AlertDescription>{m.invalidLimits}</AlertDescription>
              </Alert>
            )}
            <Button
              type="submit"
              disabled={!text.trim() || reading}
              className="min-h-11"
            >
              {m.check}
            </Button>
          </ToolPanelCardContent>
        </ToolPanelCard>
      </form>
      {report && (
        <QualityReport
          report={report}
          name={name}
          language={language}
          messages={m}
        />
      )}
    </div>
  )
}
