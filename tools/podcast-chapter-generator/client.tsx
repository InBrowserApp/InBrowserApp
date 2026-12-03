import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertTitle } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { FieldLabel } from "@workspace/ui/components/ui/field"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { chaptersJson, parseChapters, showNotes } from "./core/chapters"
import type english from "./messages/en.json"

const exampleTimes = ["00:00:00", "00:02:15", "00:08:42", "00:15:06"]
const exportButtonClass = "h-auto min-h-11 max-w-full py-2 whitespace-normal"

export default function PodcastChapterGenerator({
  messages: m,
  language,
}: {
  messages: typeof english
  language: string
}) {
  const id = useId()
  const [input, setInput] = useState("")
  const [result, setResult] = useState<ReturnType<typeof parseChapters>>()
  const number = new Intl.NumberFormat(language)
  const problems = result?.problems ?? []
  const chapters = problems.length ? undefined : result?.chapters
  const output = chapters ? showNotes(chapters) : ""

  function changeInput(value: string) {
    setInput(value)
    setResult(undefined)
  }

  return (
    <div
      className="grid min-w-0 items-start gap-4 lg:grid-cols-2"
      data-suppress-language-suggestion={Boolean(input) || undefined}
    >
      <ToolPanelCard>
        <ToolPanelCardContent className="gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <FieldLabel htmlFor={id + "-input"}>{m.input}</FieldLabel>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() =>
                changeInput(
                  m.exampleTitles
                    .map((title, i) => exampleTimes[i] + " " + title)
                    .join("\n")
                )
              }
            >
              {m.example}
            </Button>
          </div>
          <Textarea
            id={id + "-input"}
            aria-describedby={id + "-hint"}
            className="field-sizing-fixed min-h-44 resize-y font-mono"
            spellCheck={false}
            dir="ltr"
            rows={7}
            value={input}
            onChange={(event) => changeInput(event.target.value)}
          />
          <p id={id + "-hint"} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
          <Button
            type="button"
            className="min-h-11 self-start"
            disabled={!input.trim()}
            onClick={() => setResult(parseChapters(input))}
          >
            {m.generate}
          </Button>
        </ToolPanelCardContent>
      </ToolPanelCard>
      {problems.length > 0 && (
        <Alert variant="destructive" className="min-w-0 text-start">
          <AlertTitle>{m.fixErrors}</AlertTitle>
          <ul className="min-w-0 list-disc space-y-1 ps-5 text-sm wrap-anywhere">
            {problems.map(({ line, kind }) => (
              <li key={line}>
                {m.lineError
                  .replace("{line}", number.format(line))
                  .replace("{problem}", m[kind])}
              </li>
            ))}
          </ul>
        </Alert>
      )}
      {chapters && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-3">
            <FieldLabel htmlFor={id + "-output"}>{m.showNotes}</FieldLabel>
            <p role="status" className="text-sm text-muted-foreground">
              {m.count.replace("{count}", number.format(chapters.length))}
            </p>
            <Textarea
              id={id + "-output"}
              className="field-sizing-fixed min-h-44 resize-y font-mono"
              dir="ltr"
              rows={7}
              value={output}
              readOnly
            />
            {(chapters.length < 3 || chapters[0]?.startTime !== 0) && (
              <p className="text-sm text-muted-foreground">{m.notesRules}</p>
            )}
            <div className="flex flex-wrap gap-2">
              <ToolCopyButton
                className={exportButtonClass}
                value={output}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.copyFailed}
                size="default"
                variant="default"
              />
              <Button
                type="button"
                variant="outline"
                className={exportButtonClass}
                onClick={() =>
                  downloadBlob(
                    new Blob([chaptersJson(chapters)], {
                      type: "application/json+chapters",
                    }),
                    "chapters.json"
                  )
                }
              >
                <Download aria-hidden="true" />
                {m.download}
              </Button>
            </div>
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
