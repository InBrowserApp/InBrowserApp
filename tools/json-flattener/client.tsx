import { useId, useMemo, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ArrowLeftRight, Download, Eraser, Sparkles } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { limit, convert } from "./core/convert"
import type english from "./messages/en.json"
export type Messages = typeof english
const example = JSON.stringify(
  { user: { name: "Maya", active: true }, tags: ["web", "app"] },
  null,
  2
)
const flatExample = convert(example, false).text!
const editor = "field-sizing-fixed h-56 sm:h-72 font-mono text-base md:text-sm"
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const actions =
  "flex flex-wrap items-center gap-2 [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"

async function decode(file: File) {
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
}

export default function JsonFlattener({ messages: m }: { messages: Messages }) {
  const id = useId()
  const input = useRef<HTMLTextAreaElement>(null)
  const [source, setSource] = useState("")
  const [reverse, setReverse] = useState(false)
  const [status, setStatus] = useState<"reading" | "fileError" | "large">()
  const task = useTextFileImport(decode)
  function edit(text: string) {
    task.cancel()
    setStatus(undefined)
    setSource(text)
  }
  function open(file: File) {
    if (file.size > limit) {
      task.cancel()
      setStatus("large")
      return
    }
    setStatus("reading")
    void task.read(file, edit, () => setStatus("fileError"))
  }
  const { text, error } = useMemo(
    () => convert(source, reverse),
    [source, reverse]
  )
  const output = status ? "" : (text ?? "")
  const issue = status ?? error
  const clear = source || status
  const sample = reverse ? flatExample : example
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <div className={actions}>
        {[false, true].map((mode) => (
          <Button
            key={String(mode)}
            variant={reverse === mode ? "default" : "outline"}
            aria-pressed={reverse === mode}
            onClick={() => setReverse(mode)}
          >
            {mode ? m.unflatten : m.flatten}
          </Button>
        ))}
      </div>
      <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
        <div className={panel}>
          <div className={actions + " justify-between"}>
            <label className="font-medium" htmlFor={id}>
              {reverse ? m.flat : m.nested}
            </label>
            <div className={actions}>
              <ToolOpenTextFile
                size="sm"
                accept=".json,application/json,text/plain"
                label={m.openFile}
                onFile={open}
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  edit(clear ? "" : sample)
                  input.current?.focus()
                }}
              >
                {clear ? <Eraser /> : <Sparkles />}
                {clear ? m.clear : m.example}
              </Button>
            </div>
          </div>
          <Textarea
            id={id}
            ref={input}
            value={source}
            onChange={(e) => edit(e.currentTarget.value)}
            dir="ltr"
            spellCheck={false}
            placeholder={reverse ? '{"a.b": 1}' : '{"a": {"b": 1}}'}
            aria-invalid={!!issue && issue !== "reading"}
            aria-describedby={issue ? id + "error" : undefined}
            className={editor}
          />
          {issue && (
            <p
              id={id + "error"}
              role={issue === "reading" ? "status" : "alert"}
              className={
                issue === "reading"
                  ? "text-sm text-muted-foreground"
                  : "text-sm text-destructive"
              }
            >
              {m[issue]}
            </p>
          )}
        </div>
        <section className={panel} aria-busy={status === "reading"}>
          <div className={actions + " justify-between"}>
            <label htmlFor={id + "out"} className="font-medium">
              {reverse ? m.nested : m.flat}
            </label>
            <div className={actions}>
              <ToolCopyButton
                key={output}
                value={output}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
              <Button
                variant="outline"
                size="sm"
                disabled={!output}
                onClick={() =>
                  downloadBlob(
                    new Blob([output], {
                      type: "application/json;charset=utf-8",
                    }),
                    reverse ? "nested.json" : "flat.json"
                  )
                }
              >
                <Download />
                {m.download}
              </Button>
            </div>
          </div>
          <Textarea
            readOnly
            dir="ltr"
            id={id + "out"}
            spellCheck={false}
            className={editor}
            value={output}
          />
          <div className={actions}>
            <Button
              variant="outline"
              disabled={!output}
              onClick={() => {
                edit(output)
                setReverse(!reverse)
                input.current?.focus()
              }}
            >
              <ArrowLeftRight />
              {m.reverse}
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
