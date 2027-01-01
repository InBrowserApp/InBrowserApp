import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { FieldLabel } from "@workspace/ui/components/ui/field"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { check } from "./core/chapters"
import type english from "./messages/en.json"

export default function YouTubeChapterChecker({
  messages: m,
  language,
}: {
  messages: typeof english
  language: string
}) {
  const id = useId()
  const input = useRef<HTMLTextAreaElement>(null)
  const [source, setSource] = useState("")
  const [duration, setDuration] = useState("")
  const [shift, setShift] = useState("")
  const { count, problems, output, invalidDuration, invalidShift } = check(
    source,
    duration,
    shift
  )
  const empty = !source && !duration && !shift
  function selectLine(line: number) {
    const field = input.current!
    const lines = source.split("\n")
    const start = lines.slice(0, line - 1).join("\n").length + Number(line > 1)
    field.focus()
    field.setSelectionRange(start, start + lines[line - 1]!.length)
  }
  return (
    <div
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2"
      data-suppress-language-suggestion={!empty || undefined}
    >
      <ToolPanelCard className="h-auto min-w-0">
        <ToolPanelCardContent className="gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <FieldLabel htmlFor={id}>{m.input}</FieldLabel>
            <Button
              variant="ghost"
              size="sm"
              className="h-auto min-h-10 max-w-full whitespace-normal"
              onClick={() => {
                setSource(
                  empty
                    ? ["00:00", "00:15", "00:35", "00:50"]
                        .map((t, i) => t + " " + m.titles[i])
                        .join("\n")
                    : ""
                )
                setDuration(empty ? "01:00" : "")
                setShift("")
                input.current?.focus()
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
          <Textarea
            ref={input}
            id={id}
            lang={language}
            dir="ltr"
            value={source}
            onChange={(e) => setSource(e.currentTarget.value)}
            className="field-sizing-fixed min-h-44 resize-y font-mono"
            rows={7}
            spellCheck={false}
            aria-describedby={id + "hint"}
            aria-invalid={!!problems.length}
            placeholder={
              "00:00 " +
              m.titles[0] +
              "\n00:15 " +
              m.titles[1] +
              "\n00:50 " +
              m.titles[3]
            }
          />
          <p id={id + "hint"} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="grid grid-rows-[1fr_auto] gap-2">
              <FieldLabel htmlFor={id + "duration"}>{m.duration}</FieldLabel>
              <Input
                id={id + "duration"}
                dir="ltr"
                className="h-11 font-mono"
                placeholder="01:00"
                value={duration}
                onChange={(e) => setDuration(e.currentTarget.value)}
                aria-invalid={invalidDuration}
                aria-describedby={
                  invalidDuration ? id + "durationError" : undefined
                }
              />
            </div>
            <div className="grid grid-rows-[1fr_auto] gap-2">
              <FieldLabel htmlFor={id + "shift"}>{m.shift}</FieldLabel>
              <Input
                id={id + "shift"}
                dir="ltr"
                className="h-11 font-mono"
                placeholder="0"
                value={shift}
                onChange={(e) => setShift(e.currentTarget.value)}
                aria-invalid={invalidShift}
                aria-describedby={
                  invalidShift ? id + "shiftError" : id + "shiftHint"
                }
              />
            </div>
          </div>
          {invalidDuration && (
            <p
              id={id + "durationError"}
              role="alert"
              className="text-sm text-destructive"
            >
              {m.invalidDuration}
            </p>
          )}
          {invalidShift && (
            <p
              id={id + "shiftError"}
              role="alert"
              className="text-sm text-destructive"
            >
              {m.invalidShift}
            </p>
          )}
          <p id={id + "shiftHint"} className="text-sm text-muted-foreground">
            {m.shiftHint}
          </p>
        </ToolPanelCardContent>
      </ToolPanelCard>
      <ToolPanelCard className="h-auto min-w-0">
        <ToolPanelCardContent className="gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-medium">{m.output}</h2>
            <ToolCopyButton
              value={output}
              key={output}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              className="h-auto min-h-10 max-w-full whitespace-normal"
            />
          </div>
          {output && (
            <pre
              dir="ltr"
              className="max-h-96 overflow-y-auto rounded-lg bg-muted p-3 text-sm leading-7 whitespace-pre-wrap"
            >
              {output}
            </pre>
          )}
          <div
            role="status"
            className="grid gap-2 text-sm text-muted-foreground"
          >
            {!count ? (
              m.empty
            ) : output ? (
              duration.trim() ? (
                m.valid
              ) : (
                m.unchecked
              )
            ) : (
              <>
                <p className="font-medium text-destructive">{m.fix}</p>
                {count < 3 && <p>{m.count}</p>}
                {invalidDuration && <p>{m.duration}</p>}
                {invalidShift && <p>{m.shift}</p>}
              </>
            )}
          </div>
          {problems.length > 0 && (
            <ul className="max-h-80 divide-y overflow-y-auto text-sm">
              {problems.slice(0, 10).map(({ line, kind }) => (
                <li key={line}>
                  <button
                    type="button"
                    className="flex min-h-11 w-full cursor-pointer flex-wrap items-baseline gap-x-2 rounded-md px-1 py-2 text-start hover:bg-muted"
                    onClick={() => selectLine(line)}
                  >
                    <span className="font-medium underline underline-offset-4">
                      {m.line.replace("{line}", line.toLocaleString(language))}
                    </span>
                    {m[kind]}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>
    </div>
  )
}
