import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Eraser, FileText } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { numberLines, type Separator } from "./core/number"
import type english from "./messages/en.json"

export type Messages = typeof english
const editor =
  "field-sizing-fixed [unicode-bidi:plaintext] h-40 resize-y md:h-60"
export default function AddLineNumbers({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const source = useRef<HTMLTextAreaElement>(null)
  const [input, setInput] = useState("")
  const [start, setStart] = useState("1")
  const [separator, setSeparator] = useState<Separator>("period")
  const [blank, setBlank] = useState(false)
  const result = numberLines(input, start, separator, blank, lang)
  const text = result.text ?? ""
  const Action = input ? Eraser : FileText
  function exampleOrClear() {
    setInput(input ? "" : m.sample)
    source.current?.focus()
  }
  return (
    <Card>
      <CardContent className="grid gap-5 md:grid-cols-2">
        <div className="grid min-w-0 content-start gap-3">
          <div className="flex min-h-8 flex-wrap items-center justify-between gap-2">
            <label className="font-medium" htmlFor={id}>
              {m.source}
            </label>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={exampleOrClear}
            >
              <Action data-icon="inline-start" aria-hidden="true" />
              {input ? m.clear : m.example}
            </Button>
          </div>
          <Textarea
            data-line-number-editor=""
            ref={source}
            aria-invalid={result.error === "large"}
            aria-describedby={
              result.error === "large" ? id + "-limit" : undefined
            }
            id={id}
            className={editor}
            spellCheck={false}
            placeholder={m.paste}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <div className="grid grid-cols-2 items-end gap-3">
            <label className="grid min-w-0 gap-2 text-sm font-medium">
              {m.start}
              <Input
                dir="ltr"
                className="h-11"
                inputMode="numeric"
                value={start}
                aria-describedby={id + "-hint"}
                aria-invalid={result.error === "invalid"}
                onChange={(e) => setStart(e.target.value)}
              />
            </label>
            <label className="grid min-w-0 gap-2 text-sm font-medium">
              {m.separator}
              <select
                className="h-11 w-full rounded-lg border border-input bg-background px-2 font-normal dark:scheme-dark"
                value={separator}
                onChange={(e) => setSeparator(e.target.value as Separator)}
              >
                <option dir="ltr" value="period">
                  1.
                </option>
                <option dir="ltr" value="paren">
                  1)
                </option>
                <option dir="ltr" value="colon">
                  1:
                </option>
                <option value="space">{m.space}</option>
                <option value="tab">{m.tab}</option>
              </select>
            </label>
          </div>
          <div id={id + "-hint"} className="text-sm text-muted-foreground">
            {result.error === "invalid" ? (
              <span role="alert" className="text-destructive">
                {m.invalid}
              </span>
            ) : (
              m.hint
            )}
          </div>
          <label className="flex w-fit items-center gap-2 text-sm">
            <Checkbox
              checked={blank}
              onCheckedChange={(v) => setBlank(v === true)}
            />
            {m.blank}
          </label>
          {result.error === "large" && (
            <p
              id={id + "-limit"}
              role="alert"
              className="text-sm text-destructive"
            >
              {m.large}
            </p>
          )}
        </div>
        <div className="grid min-w-0 content-start gap-3">
          <div className="flex min-h-8 flex-wrap items-center justify-between gap-2">
            <label className="font-medium" htmlFor={id + "-output"}>
              {m.output}
            </label>
            <span role="status" className="text-sm text-muted-foreground">
              {input &&
                result.count !== undefined &&
                m.count.replace("{count}", result.count.toLocaleString(lang))}
            </span>
          </div>
          <Textarea
            data-line-number-editor=""
            id={id + "-output"}
            className={editor}
            readOnly
            spellCheck={false}
            value={text}
            placeholder={m.prompt}
          />
          <div className="flex flex-wrap gap-2">
            <ToolCopyButton
              key={text}
              value={text}
              variant="default"
              size="default"
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
            <Button
              type="button"
              variant="outline"
              disabled={!text}
              onClick={() =>
                downloadBlob(
                  new Blob([text], { type: "text/plain;charset=utf-8" }),
                  "numbered-lines.txt"
                )
              }
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              {m.download}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
