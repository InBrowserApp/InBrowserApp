import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Eraser, FileText } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { lineWidth, wrapText } from "./core/wrap"
import type english from "./messages/en.json"

export type Messages = typeof english
const previewLimit = 2000
const defaultWidth = "72"
const editor =
  "field-sizing-fixed [unicode-bidi:plaintext] h-40 resize-y md:h-60"

export default function TextWrapper({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const source = useRef<HTMLTextAreaElement>(null)
  const [input, setInput] = useState("")
  const [raw, setRaw] = useState(defaultWidth)
  const [split, setSplit] = useState(true)
  const [reflow, setReflow] = useState(false)
  const width = lineWidth(raw, lang)
  const tooLong = input.length > 100000
  const result =
    width && !tooLong && input.trim()
      ? wrapText(input, width, split, reflow)
      : null
  const text = result?.text ?? ""
  const limited = result && result.lines > previewLimit
  const Action = input ? Eraser : FileText
  return (
    <Card className="min-w-0 [overflow-wrap:anywhere]">
      <CardContent className="grid min-w-0 gap-5 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)]">
        <div className="grid min-w-0 content-start gap-3">
          <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
            <label className="font-medium" htmlFor={id}>
              {m.source}
            </label>
            <Button
              variant="ghost"
              size="sm"
              className="h-auto min-h-10 whitespace-normal"
              onClick={() => {
                if (!input && !width) setRaw(defaultWidth)
                setInput(input ? "" : m.sample)
                source.current?.focus()
              }}
            >
              <Action />
              {input ? m.clear : m.example}
            </Button>
          </div>
          <Textarea
            ref={source}
            id={id}
            dir="auto"
            className={editor}
            spellCheck={false}
            placeholder={m.paste}
            value={input}
            aria-invalid={tooLong}
            aria-describedby={tooLong ? id + "tooLong" : undefined}
            onChange={(e) => setInput(e.target.value)}
          />
          {tooLong && (
            <p
              role="alert"
              id={id + "tooLong"}
              className="text-sm text-destructive"
            >
              {m.tooLong}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor={id + "width"} className="text-sm font-medium">
              {m.width}
            </label>
            <Input
              id={id + "width"}
              className="h-11 w-24 tabular-nums"
              inputMode="numeric"
              dir="ltr"
              autoComplete="off"
              value={raw}
              aria-invalid={!width}
              aria-describedby={!width ? id + "invalid" : undefined}
              onChange={(e) => setRaw(e.target.value)}
            />
          </div>
          {!width && (
            <p
              role="alert"
              id={id + "invalid"}
              className="text-sm text-destructive"
            >
              {m.invalid}
            </p>
          )}
          <label className="flex min-h-9 cursor-pointer items-center gap-2 text-sm">
            <Checkbox
              checked={split}
              onCheckedChange={(v) => setSplit(v === true)}
            />
            {m.split}
          </label>
          <label className="flex min-h-9 cursor-pointer items-center gap-2 text-sm">
            <Checkbox
              checked={reflow}
              onCheckedChange={(v) => setReflow(v === true)}
            />
            {m.reflow}
          </label>
        </div>
        <div className="grid min-w-0 content-start gap-3">
          <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
            <label className="font-medium" htmlFor={id + "output"}>
              {m.result}
            </label>
            <span role="status" className="text-sm text-muted-foreground">
              {result &&
                m.count
                  .replace("{lines}", result.lines.toLocaleString(lang))
                  .replace("{longest}", result.longest.toLocaleString(lang))}
            </span>
          </div>
          <Textarea
            id={id + "output"}
            dir="auto"
            className={editor + " font-mono md:text-[13px]"}
            readOnly
            wrap={text ? "off" : "soft"}
            spellCheck={false}
            aria-describedby={limited ? id + "limited" : undefined}
            value={limited ? text.split("\n", previewLimit).join("\n") : text}
            placeholder={m.preview}
          />
          {limited && (
            <p className="text-sm text-muted-foreground" id={id + "limited"}>
              {m.limited.replace("{limit}", previewLimit.toLocaleString(lang))}
            </p>
          )}
          <div className="flex flex-wrap gap-2 [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal">
            <ToolCopyButton
              key={text}
              value={text}
              size="default"
              variant="default"
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
            <Button
              variant="outline"
              disabled={!text}
              onClick={() =>
                downloadBlob(
                  new Blob([text], { type: "text/plain;charset=utf-8" }),
                  "wrapped-text.txt"
                )
              }
            >
              <Download />
              {m.download}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
