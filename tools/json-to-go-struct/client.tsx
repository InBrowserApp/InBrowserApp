import { useRef, useId, useMemo, useState, type ChangeEvent } from "react"
import hljs from "highlight.js/lib/core"
import go from "highlight.js/lib/languages/go"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Eraser, FileJson2, FileText } from "@workspace/ui/icons"
import { generate, maxBytes } from "./core/generate"
import type english from "./messages/en.json"
import "./highlight.css"

hljs.registerLanguage("go", go)
export type Messages = typeof english
const sample = `{
  "users": [
    {
      "user_id": 42,
      "name": "Ada",
      "active": true
    },
    {
      "user_id": 87,
      "name": null
    }
  ]
}`
const panel =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
const actions = "flex flex-wrap items-center justify-between gap-2"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
export default function JsonToGo({ messages: m }: { messages: Messages }) {
  const id = useId()
  const picker = useRef<HTMLInputElement>(null)
  const input = useRef<HTMLTextAreaElement>(null)
  const revision = useRef(0)
  const [text, setText] = useState("")
  const [name, setName] = useState("Response")
  const [issue, setIssue] = useState<"limit" | "read">()
  const result = useMemo(() => generate(text, name), [text, name])
  const output = "code" in result ? result : undefined
  const error =
    issue ??
    ("error" in result && result.error !== "empty" ? result.error : undefined)
  const code = output?.code ?? ""
  const file = useMemo(
    () =>
      output && new Blob([output.source], { type: "text/plain;charset=utf-8" }),
    [output]
  )
  const highlighted = useMemo(
    () => hljs.highlight(code, { language: "go" }).value,
    [code]
  )
  function change(value: string) {
    revision.current++
    setIssue(undefined)
    setText(value)
  }
  async function open(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0]
    event.currentTarget.value = ""
    if (!file) return
    const current = ++revision.current
    if (file.size > maxBytes) {
      setIssue("limit")
      return
    }
    try {
      const value = await file.text()
      if (revision.current === current) change(value)
    } catch {
      if (revision.current === current) setIssue("read")
    }
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <div className={panel}>
        <div className={actions}>
          <label htmlFor={id} className="font-medium">
            {m.input}
          </label>
          <Button
            variant="outline"
            size="sm"
            className={button}
            onClick={() => picker.current?.click()}
          >
            <FileText />
            {m.open}
          </Button>
          <input
            type="file"
            hidden
            ref={picker}
            accept=".json,application/json"
            onChange={(e) => void open(e)}
          />
        </div>
        <Textarea
          ref={input}
          id={id}
          dir="ltr"
          autoCapitalize="off"
          spellCheck={false}
          placeholder={m.paste}
          value={text}
          onChange={(e) => change(e.target.value)}
          className="field-sizing-fixed h-64 resize-y font-mono text-sm lg:h-80"
          aria-invalid={!!error && error !== "badName"}
          aria-describedby={
            error && error !== "badName" ? id + "error" : undefined
          }
        />
        {error && error !== "badName" && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + "error"}
          >
            {m[error]}
          </p>
        )}
        <div className={actions}>
          <label className="flex min-w-0 flex-wrap items-center gap-2 text-sm font-medium">
            {m.name}
            <Input
              dir="ltr"
              className="h-11 w-40 max-w-full font-mono"
              value={name}
              spellCheck={false}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={error === "badName"}
              aria-describedby={error === "badName" ? id + "name" : undefined}
            />
          </label>
          <Button
            variant="ghost"
            className={button}
            size="sm"
            onClick={() => {
              change(text ? "" : sample)
              if (!text) setName("Response")
              input.current?.focus()
            }}
          >
            {text ? <Eraser /> : <FileJson2 />}
            {text ? m.clear : m.sample}
          </Button>
        </div>
        {error === "badName" && (
          <p role="alert" id={id + "name"} className="text-sm text-destructive">
            {m.badName}
          </p>
        )}
      </div>
      <section className={panel}>
        <div className={actions}>
          <h2 className="font-medium">{m.output}</h2>
          <ToolCopyButton
            variant="default"
            className={button}
            key={code}
            value={code}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        {code ? (
          <pre
            dir="ltr"
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard scrolling for generated source.
            tabIndex={0}
            aria-label={m.output}
            className="json-go-code h-64 overflow-auto rounded-lg border bg-background p-3 text-left font-mono text-sm whitespace-pre-wrap [tab-size:4] lg:h-80 lg:whitespace-pre"
          >
            <code dangerouslySetInnerHTML={{ __html: highlighted }} />
          </pre>
        ) : (
          <div className="grid h-64 place-items-center rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground lg:h-80">
            {m.empty}
          </div>
        )}
        <div className="flex flex-wrap items-center justify-end gap-2">
          {output?.numbers && (
            <span className="min-w-40 flex-1 text-sm text-muted-foreground">
              {m.import}
            </span>
          )}
          {file ? (
            <DocumentDownload
              file={file}
              filename="model.go"
              label={m.download}
            />
          ) : (
            <Button disabled variant="outline">
              <Download />
              {m.download}
            </Button>
          )}
        </div>
        {output?.fallback && (
          <p role="status" className="text-sm text-muted-foreground">
            {m.fallback}
          </p>
        )}
      </section>
    </div>
  )
}
