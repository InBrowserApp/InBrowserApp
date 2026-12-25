import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { convert, type System } from "./core/dates"
import type english from "./messages/en.json"

export type Messages = typeof english
const editor =
  "field-sizing-fixed h-36 resize-y font-mono placeholder:font-sans md:h-56 md:text-base"

export default function ExcelDateConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const example = [
    "40729",
    (40729.5).toLocaleString(lang, {
      useGrouping: false,
      numberingSystem: "latn",
    }),
    "2011-07-05 06:00",
  ].join("\n")
  const input = useRef<HTMLTextAreaElement>(null)
  const [source, setSource] = useState("")
  const [system, setSystem] = useState<System>(1900)
  const result = convert(source, system, lang)
  const text = result.text ?? ""
  return (
    <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 [overflow-wrap:anywhere] sm:p-5">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span id={id + "system"} className="text-sm font-medium">
          {m.system}
        </span>
        <div
          role="group"
          aria-labelledby={id + "system"}
          className="flex gap-1 rounded-lg bg-muted p-1"
        >
          {([1900, 1904] as const).map((year) => (
            <Button
              key={year}
              type="button"
              size="sm"
              variant={system === year ? "default" : "ghost"}
              aria-pressed={system === year}
              onClick={() => setSystem(year)}
            >
              {year}
            </Button>
          ))}
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid min-w-0 content-start gap-2">
          <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
            <label htmlFor={id} className="font-medium">
              {m.source}
            </label>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setSource(source ? "" : example)
                input.current?.focus()
              }}
            >
              {source ? <Eraser /> : <BookOpen />}
              {source ? m.clear : m.example}
            </Button>
          </div>
          <Textarea
            ref={input}
            data-excel-date-editor=""
            id={id}
            dir="ltr"
            spellCheck={false}
            autoComplete="off"
            className={editor}
            placeholder={example}
            value={source}
            aria-invalid={!!result.error}
            aria-describedby={
              id + "hint" + (result.error ? " " + id + "error" : "")
            }
            onChange={(e) => setSource(e.target.value)}
          />
          <p className="text-sm text-muted-foreground" id={id + "hint"}>
            {m.hint}
          </p>
          {result.error && (
            <p
              role="alert"
              className="text-sm text-destructive"
              id={id + "error"}
            >
              {result.line !== undefined && (
                <>
                  {m.line.replace("{line}", result.line.toLocaleString(lang))}{" "}
                  ·{" "}
                </>
              )}
              {m[result.error].replace("{year}", String(system))}
            </p>
          )}
        </div>
        <div className="grid min-w-0 content-start gap-2">
          <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
            <label htmlFor={id + "output"} className="font-medium">
              {m.output}
            </label>
            <ToolCopyButton
              key={text}
              value={text}
              variant="default"
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </div>
          <Textarea
            id={id + "output"}
            className={editor}
            dir={text ? "ltr" : undefined}
            readOnly
            spellCheck={false}
            value={text}
            placeholder={m.prompt}
          />
          <span role="status" className="text-sm text-muted-foreground">
            {result.count
              ? m.count.replace("{count}", result.count.toLocaleString(lang))
              : ""}
          </span>
        </div>
      </div>
    </div>
  )
}
