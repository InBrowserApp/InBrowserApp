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
import { flatten, convert, parse, limit } from "./core/xml"
import type english from "./messages/en.json"
export type Messages = typeof english

const sample = `<catalog>
  <item id="007">
    <name>Tea</name>
    <tag>green</tag>
    <tag>organic</tag>
  </item>
  <item id="008">
    <name>Coffee</name>
    <tag>dark</tag>
  </item>
</catalog>`
const actions =
  "flex flex-wrap items-center gap-2 [&_button]:min-h-10 [&_button]:h-auto [&_button]:whitespace-normal [&_button]:max-w-full"
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
async function decode(file: File) {
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
}
export default function XmlToCsvConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [source, setSource] = useState("")
  const [status, setStatus] = useState<"large" | "fileError" | "reading">()
  const [path, setPath] = useState("")
  const [delimiter, setDelimiter] = useState(",")
  const [protect, setProtect] = useState(true)
  const task = useTextFileImport(decode)
  const parsed = useMemo(() => parse(source), [source])
  const data = parsed && "groups" in parsed ? parsed : null
  const selected = data?.groups.has(path) ? path : data?.suggested
  const matches = selected ? data?.groups.get(selected) : undefined
  const table = useMemo(() => (matches ? flatten(matches) : null), [matches])
  const result = useMemo(
    () => convert(table, delimiter, protect),
    [table, delimiter, protect]
  )
  const n = (value: number) => value.toLocaleString(lang)
  const format = delimiter === "\t" ? "TSV" : "CSV"
  const error = status
    ? m[status]
    : parsed && "error" in parsed
      ? parsed.error === "invalid"
        ? m.invalid
            .replace("{line}", n(parsed.line))
            .replace("{column}", n(parsed.column))
        : m[parsed.error]
      : ""
  function edit(text: string) {
    task.cancel()
    setSource(text)
    setStatus(undefined)
    if (!text) setPath("")
    setProtect(true)
  }
  function open(file: File) {
    task.cancel()
    if (file.size > limit) {
      setStatus("large")
      return
    }
    setStatus("reading")
    void task.read(
      file,
      (text) => {
        setPath("")
        edit(text)
      },
      () => setStatus("fileError")
    )
  }
  function download(text: string) {
    const mime = format === "CSV" ? "text/csv" : "text/tab-separated-values"
    downloadBlob(
      new Blob(["\uFEFF", text], { type: mime + ";charset=utf-8" }),
      "records." + format.toLowerCase()
    )
  }
  const clear = !!(source || status)
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel}>
        <div className={actions + " justify-between"}>
          <label htmlFor={id} className="font-medium">
            {m.input}
          </label>
          <div className={actions}>
            <ToolOpenTextFile
              label={m.open}
              onFile={open}
              accept=".xml,text/xml,application/xml,.txt"
              size="sm"
            />
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                edit(clear ? "" : sample)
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
          className="field-sizing-fixed h-60 font-mono"
          placeholder={m.placeholder}
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect="off"
          dir="ltr"
          value={source}
          onChange={(e) => edit(e.target.value)}
          aria-invalid={!!parsed && "error" in parsed}
          aria-describedby={error ? id + "error" : undefined}
        />
        {error && (
          <p
            role={status === "reading" ? "status" : "alert"}
            id={id + "error"}
            className={
              status === "reading" ? "text-sm" : "text-sm text-destructive"
            }
          >
            {error}
          </p>
        )}
        <p className="text-sm text-muted-foreground">{m.limit}</p>
      </section>
      <section className={panel}>
        <h2 className="font-medium">{m.preview}</h2>
        {data ? (
          <>
            <div className="grid min-w-0 gap-3 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
              <label className="grid min-w-0 content-end gap-2 text-sm font-medium">
                {m.row}
                <select
                  dir="ltr"
                  className={select}
                  value={selected}
                  onChange={(e) => setPath(e.target.value)}
                >
                  {[...data.groups].map(([key, rows]) => (
                    <option key={key} value={key}>
                      {key} ({n(rows.length)})
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid min-w-0 content-end gap-2 text-sm font-medium">
                {m.delimiter}
                <select
                  className={select}
                  value={delimiter}
                  onChange={(e) => setDelimiter(e.target.value)}
                >
                  <option value=",">{m.comma}</option>
                  <option value=";">{m.semicolon}</option>
                  <option value={"\t"}>{m.tab}</option>
                </select>
              </label>
            </div>
            <p className="text-sm text-muted-foreground">{m.scope}</p>
            {result ? (
              <>
                <p role="status" className="text-sm tabular-nums">
                  {m.count
                    .replace("{rows}", n(result.rows.length))
                    .replace("{columns}", n(result.names.length))}
                </p>
                <div
                  dir="ltr"
                  role="region"
                  aria-label={m.preview}
                  // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Enable keyboard scrolling of wide tables.
                  tabIndex={0}
                  className="max-h-80 overflow-auto rounded-lg focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <table className="w-max min-w-full border-collapse text-sm whitespace-pre-wrap [&_td]:max-w-56 [&_td]:border [&_td]:p-2 [&_td]:align-top [&_th]:max-w-56 [&_th]:border [&_th]:bg-muted [&_th]:p-2 [&_th]:text-start">
                    <thead>
                      <tr>
                        {result.names.map((name) => (
                          <th key={name} scope="col">
                            {name}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {result.rows.slice(0, 10).map((row, i) => (
                        <tr key={i}>
                          {row.map((cell, j) => (
                            <td key={j} dir="auto">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {result.rows.length > 10 && (
                  <p className="text-sm text-muted-foreground">{m.first}</p>
                )}
                {result.risky && (
                  <>
                    <label className="flex items-start gap-2 text-sm">
                      <input
                        className="mt-0.5 size-4 shrink-0"
                        type="checkbox"
                        checked={protect}
                        onChange={(e) => setProtect(e.target.checked)}
                      />
                      {m.protect}
                    </label>
                    {!protect && (
                      <p className="text-sm text-destructive">{m.risk}</p>
                    )}
                  </>
                )}
                <div className={actions}>
                  <Button
                    disabled={status === "reading"}
                    onClick={() => download(result.text)}
                  >
                    <Download />
                    {m.download.replace("{format}", format)}
                  </Button>
                  <ToolCopyButton
                    disabled={status === "reading"}
                    key={result.text}
                    size="default"
                    value={result.text}
                    copyLabel={m.copy.replace("{format}", format)}
                    copiedLabel={m.copied}
                    failedLabel={m.failed}
                  />
                </div>
              </>
            ) : (
              <p role="alert" className="text-sm text-destructive">
                {m.wide}
              </p>
            )}
          </>
        ) : (
          <p className="rounded-lg bg-muted p-5 text-center text-sm text-muted-foreground">
            {m.empty}
          </p>
        )}
      </section>
    </div>
  )
}
