import { useCallback, useId, useMemo, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Eraser, Sparkles } from "@workspace/ui/icons"
import { limit, parseRecords } from "./core/convert"
import type Messages from "./messages/en.json"
const example = `[
  {"name":"Maya","contact":{"city":"Oslo"},"score":0},
  {"name":"Leo","contact":{"city":"Lima"},"score":42}
]`

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const actions =
  "flex flex-wrap items-center gap-2 [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"

async function decode(file: File) {
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
}

export type TableProps = {
  messages: typeof Messages
  lang: string
}

export function JsonTable({
  messages: m,
  lang,
  format,
  download,
}: TableProps & {
  format: (header: string[], rows: string[][]) => string
  download: (table: string, lang: string) => void
}) {
  const id = useId()
  const [source, setSource] = useState("")
  const [expand, setExpand] = useState(true)
  const [code, setCode] = useState(false)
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
  const attach = useCallback((node: HTMLTextAreaElement | null) => {
    if (node) setSource(node.value)
  }, [])
  const parsed = useMemo(() => parseRecords(source, expand), [source, expand])
  const reading = status === "reading"
  const result = !status && parsed?.header ? parsed : null
  const table = useMemo(
    () => (result ? format(result.header, result.rows) : ""),
    [format, result]
  )
  const issue = status ?? parsed?.error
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
                setExpand(true)
                setCode(false)
              }}
            >
              {clear ? <Eraser /> : <Sparkles />}
              {clear ? m.clear : m.example}
            </Button>
          </div>
        </div>
        <Textarea
          id={id}
          ref={attach}
          autoCapitalize="none"
          autoCorrect="off"
          value={source}
          onChange={(e) => edit(e.currentTarget.value)}
          dir="ltr"
          spellCheck={false}
          placeholder={m.inputHint}
          aria-invalid={!!error}
          aria-describedby={error ? id + "error" : undefined}
          className="field-sizing-fixed h-64 font-mono"
        />
        {error && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {error}
          </p>
        )}
        <label
          aria-label={m.flatten}
          className="flex cursor-pointer items-start gap-2 text-sm"
        >
          <input
            type="checkbox"
            checked={expand}
            onChange={(e) => setExpand(e.target.checked)}
            className="mt-0.5 size-4 shrink-0 accent-primary"
          />
          <span className="grid gap-1">
            <span className="font-medium">{m.flatten}</span>
            <span className="text-muted-foreground">{m.flattenHint}</span>
          </span>
        </label>
      </div>
      <section className={panel} aria-busy={reading}>
        <div className={actions}>
          {[false, true].map((active) => (
            <Button
              key={String(active)}
              variant={code === active ? "secondary" : "ghost"}
              aria-pressed={code === active}
              onClick={() => setCode(active)}
            >
              {active ? m.code : m.preview}
            </Button>
          ))}
        </div>
        {result ? (
          <>
            <p role="status" className="text-sm text-muted-foreground">
              {m.summary
                .replace("{rows}", result.rows.length.toLocaleString(lang))
                .replace(
                  "{columns}",
                  result.header.length.toLocaleString(lang)
                )}
            </p>
            {code ? (
              <Textarea
                readOnly
                dir="ltr"
                aria-label={m.code}
                value={table}
                spellCheck={false}
                wrap="off"
                className="field-sizing-fixed h-72 overflow-x-auto font-mono whitespace-pre"
              />
            ) : (
              <div
                dir="ltr"
                role="region"
                aria-label={m.preview}
                // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard scrolling for large tables.
                tabIndex={0}
                className="max-h-72 overflow-auto rounded-lg focus-visible:ring-2 focus-visible:ring-ring"
              >
                <table className="w-max min-w-full border-collapse text-sm whitespace-pre-wrap [&_td]:max-w-60 [&_td]:border [&_td]:p-2 [&_td]:align-top [&_th]:max-w-60 [&_th]:border [&_th]:bg-muted [&_th]:p-2 [&_th]:text-start">
                  <thead className="sticky top-0">
                    <tr>
                      {result.header.map((name, i) => (
                        <th key={i} scope="col" dir="auto">
                          {name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {result.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((v, i) => (
                          <td key={i} dir="auto">
                            {v}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        ) : (
          <p className="rounded-lg bg-muted p-5 text-center text-sm text-muted-foreground">
            {error || reading ? "—" : m.empty}
          </p>
        )}
        <div className={actions}>
          <ToolCopyButton
            disabled={!table}
            key={table}
            value={table}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            variant="default"
            size="default"
          />
          <Button
            variant="outline"
            disabled={!table}
            onClick={() => download(table, lang)}
          >
            <Download />
            {m.download}
          </Button>
        </div>
      </section>
    </div>
  )
}
