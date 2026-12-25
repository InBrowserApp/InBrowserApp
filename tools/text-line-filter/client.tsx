import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Eraser, FileText } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { filterLines, type Position } from "./core/filter"
import type english from "./messages/en.json"

export type Messages = typeof english
const editor = "field-sizing-fixed h-40 resize-y md:h-60"
const sample = "09:00 INFO  start\n09:01 ERROR timeout\n09:02 INFO  no errors"

export default function TextLineFilter({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const source = useRef<HTMLTextAreaElement>(null)
  const [input, setInput] = useState("")
  const [query, setQuery] = useState("")
  const [position, setPosition] = useState<Position>("contains")
  const [remove, setRemove] = useState(false)
  const [caseSensitive, setCaseSensitive] = useState(false)
  const result = filterLines(input, query, { position, remove, caseSensitive })
  const text = result?.text ?? ""
  const Action = input ? Eraser : FileText
  function exampleOrClear() {
    setInput(input ? "" : sample)
    setQuery(input ? "" : "error")
    setPosition("contains")
    setRemove(false)
    setCaseSensitive(false)
    source.current?.focus()
  }
  return (
    <Card>
      <CardContent className="grid gap-5 md:grid-cols-2">
        <div className="grid min-w-0 content-start gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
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
            ref={source}
            id={id}
            className={editor}
            dir="auto"
            spellCheck={false}
            placeholder={m.paste}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex flex-wrap gap-1 rounded-lg bg-muted p-1"
              role="group"
              aria-label={m.action}
            >
              {(["keep", "remove"] as const).map((action) => (
                <Button
                  key={action}
                  type="button"
                  size="sm"
                  aria-pressed={remove === (action === "remove")}
                  variant={
                    remove === (action === "remove") ? "default" : "ghost"
                  }
                  onClick={() => setRemove(action === "remove")}
                >
                  {m[action]}
                </Button>
              ))}
            </div>
            <select
              className="h-10 min-w-0 grow rounded-lg border border-input bg-background px-2 text-sm"
              aria-label={m.match}
              value={position}
              onChange={(e) => setPosition(e.target.value as Position)}
            >
              {(["contains", "starts", "ends"] as const).map((key) => (
                <option key={key} value={key}>
                  {m[key]}
                </option>
              ))}
            </select>
          </div>
          <Input
            dir="auto"
            className="h-11"
            aria-label={m.query}
            placeholder={m.query}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            spellCheck={false}
          />
          <label className="flex w-fit items-center gap-2 text-sm">
            <Checkbox
              checked={caseSensitive}
              onCheckedChange={(v) => setCaseSensitive(v === true)}
            />
            {m.caseSensitive}
          </label>
        </div>
        <div className="grid min-w-0 content-start gap-3">
          <div className="flex min-h-8 flex-wrap items-center justify-between gap-2">
            <label className="font-medium" htmlFor={id + "-output"}>
              {m.output}
            </label>
            <span role="status" className="text-sm text-muted-foreground">
              {result &&
                m.count
                  .replace("{kept}", result.kept.toLocaleString(lang))
                  .replace("{total}", result.total.toLocaleString(lang))}
            </span>
          </div>
          <Textarea
            id={id + "-output"}
            className={editor}
            readOnly
            dir="auto"
            spellCheck={false}
            value={text}
            placeholder={result ? m.none : m.prompt}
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
                  "filtered-lines.txt"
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
