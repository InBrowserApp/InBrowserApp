import { useRef, useId, useMemo, useState } from "react"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import hljs from "highlight.js/lib/core"
import go from "highlight.js/lib/languages/go"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Eraser, FileJson2 } from "@workspace/ui/icons"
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
  const input = useRef<HTMLTextAreaElement>(null)
  const importer = useTextFileImport(async (file) =>
    new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer())
  )
  const [text, setText] = useState("")
  const [name, setName] = useState("Response")
  const [issue, setIssue] = useState<"limit" | "read" | "pending">()
  const result = useMemo(() => generate(text, name), [text, name])
  const output = !issue && "code" in result ? result : undefined
  const error =
    issue === "pending"
      ? undefined
      : (issue ??
        ("error" in result && result.error !== "empty"
          ? result.error
          : undefined))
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
    importer.cancel()
    setIssue(undefined)
    setText(value)
  }
  function open(file: File) {
    if (file.size > maxBytes) {
      importer.cancel()
      setIssue("limit")
      return
    }
    setIssue("pending")
    void importer.read(file, change, () => setIssue("read"))
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <div className={panel}>
        <div className={actions}>
          <label htmlFor={id} className="font-medium">
            {m.input}
          </label>
          <ToolOpenTextFile
            accept=".json,application/json"
            label={m.open}
            onFile={open}
            size="sm"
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
            className="json-go-code h-64 overflow-auto rounded-lg border bg-background p-3 text-left font-mono text-xs whitespace-pre [tab-size:2] sm:text-sm sm:[tab-size:4] lg:h-80"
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
