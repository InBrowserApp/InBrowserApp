import { useCallback, useRef, useId, useMemo, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Eraser, Sparkles } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { limit, convert } from "./core/convert"
import type Messages from "./messages/en.json"
const example = JSON.stringify(
  { id: "007", roles: ["editor"], active: true },
  null,
  2
)

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const actions =
  "flex flex-wrap items-center gap-2 [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"

async function decode(file: File) {
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
}

export default function JsonToPhpArray({
  messages: m,
}: {
  messages: typeof Messages
}) {
  const id = useId()
  const [source, setSource] = useState("")
  const input = useRef<HTMLTextAreaElement>(null)
  const attach = useCallback((node: HTMLTextAreaElement | null) => {
    input.current = node
    if (node) setSource(node.value)
  }, [])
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
  const result = useMemo(() => convert(source), [source])
  const code = !status && result && "code" in result ? result.code : ""
  const issue =
    status ?? (result && "error" in result ? result.error : undefined)
  const error = issue && issue !== "reading" ? m[issue] : ""
  const clear = source || status
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <div className={panel}>
        <div className={actions + " justify-between"}>
          <label className="font-medium" htmlFor={id}>
            {m.input}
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
                edit(clear ? "" : example)
                input.current!.focus()
              }}
            >
              {clear ? <Eraser /> : <Sparkles />}
              {clear ? m.clear : m.example}
            </Button>
          </div>
        </div>
        <Textarea
          ref={attach}
          id={id}
          value={source}
          onChange={(e) => edit(e.currentTarget.value)}
          dir="ltr"
          spellCheck={false}
          placeholder={m.inputHint}
          aria-invalid={!!error}
          aria-describedby={error ? id + "error" : undefined}
          className="field-sizing-fixed h-64 font-mono sm:h-72"
        />
        <p
          id={id + "error"}
          aria-live="polite"
          className="text-sm text-destructive empty:sr-only"
        >
          {error}
        </p>
      </div>
      <section className={panel} aria-busy={status === "reading"}>
        <div className={actions + " justify-between"}>
          <label className="font-medium" htmlFor={id + "out"}>
            {m.output}
          </label>
          <ToolCopyButton
            key={code}
            value={code}
            className="h-auto min-h-10 max-w-full whitespace-normal"
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <Textarea
          id={id + "out"}
          readOnly
          dir="ltr"
          value={code}
          placeholder={status === "reading" ? m.reading : m.empty}
          spellCheck={false}
          className="field-sizing-fixed h-64 font-mono sm:h-72"
        />
        <div className={actions + " justify-between"}>
          <p className="min-w-40 flex-1 text-sm text-muted-foreground">
            {m.hint}
          </p>
          <Button
            variant="outline"
            disabled={!code}
            onClick={() =>
              downloadBlob(
                new Blob(["<?php\n\nreturn ", code, ";\n"], {
                  type: "text/plain;charset=utf-8",
                }),
                "data.php"
              )
            }
          >
            <Download />
            {m.download}
          </Button>
        </div>
      </section>
    </div>
  )
}
