import { useId, useMemo, useState } from "react"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Sparkles, Eraser, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, limit } from "./core/aiken"
import type english from "./messages/en.json"
export type Messages = typeof english
const previewLimit = 8192
const actions =
  "flex flex-wrap items-center gap-2 [&_button]:min-h-10 [&_button]:h-auto [&_button]:whitespace-normal [&_button]:max-w-full"
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
async function decode(file: File) {
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
}
export default function CsvToAikenConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [source, setSource] = useState("")
  const [status, setStatus] = useState<"fileError" | "large" | "reading">()
  const task = useTextFileImport(decode)
  function edit(text: string) {
    task.cancel()
    setSource(text)
    setStatus(undefined)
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
  const output = status ? "" : (result?.text ?? "")
  const error = status === "reading" ? undefined : (status ?? result?.error)
  const clear = !!(source || status)
  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2">
      <section className={panel}>
        <div className={actions + " justify-between"}>
          <label htmlFor={id} className="font-medium">
            {m.input}
          </label>
          <div className={actions}>
            <ToolOpenTextFile
              label={m.open}
              onFile={open}
              accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values,text/plain"
              size="sm"
            />
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                edit(clear ? "" : m.sample)
                document.getElementById(id)?.focus()
              }}
            >
              {clear ? <Eraser /> : <Sparkles />}
              {clear ? m.clear : m.example}
            </Button>
          </div>
        </div>
        <Textarea
          id={id}
          dir="ltr"
          className="field-sizing-fixed h-56 font-mono"
          spellCheck={false}
          placeholder={m.sample}
          value={source.replace(/\r\n?/g, "\n")}
          onChange={(e) => edit(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={id + "-hint"}
        />
        <div
          id={id + "-hint"}
          className="space-y-1 text-sm text-muted-foreground"
        >
          {error && (
            <p role="alert" className="text-destructive">
              {!status && result?.record && (
                <strong>
                  {m.record.replace("{n}", result.record.toLocaleString(lang))}{" "}
                  ·{" "}
                </strong>
              )}
              {m[error]}
            </p>
          )}
          <p>{m.hint}</p>
          <code dir="ltr" className="block text-foreground">
            Question,A,B,C,Answer
          </code>
        </div>
      </section>
      <section className={panel} aria-busy={status === "reading"}>
        <div className={actions + " justify-between"}>
          <h2 className="font-medium">{m.output}</h2>
          <div className={actions}>
            <ToolCopyButton
              key={output}
              value={output}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
            <Button
              size="sm"
              disabled={!output}
              onClick={() =>
                downloadBlob(
                  new Blob([output], { type: "text/plain;charset=utf-8" }),
                  "quiz-aiken.txt"
                )
              }
            >
              <Download />
              {m.download}
            </Button>
          </div>
        </div>
        {output ? (
          <Textarea
            readOnly
            aria-label={m.output}
            value={output.slice(0, previewLimit)}
            dir="ltr"
            spellCheck={false}
            className="max-h-96 min-h-56 bg-muted/50 p-3 font-mono"
          />
        ) : (
          !error && (
            <p className="grid min-h-32 place-items-center rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground lg:min-h-56">
              {m.empty}
            </p>
          )
        )}
        <p role="status" className="text-sm text-muted-foreground">
          {output &&
            result?.count &&
            m.count.replace("{n}", result.count.toLocaleString(lang))}
        </p>
        {output.length > previewLimit && (
          <p className="text-sm text-muted-foreground">{m.preview}</p>
        )}
      </section>
    </div>
  )
}
