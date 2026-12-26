import { useId, useMemo, useState } from "react"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  parse,
  previewLimit,
  fields,
  type Mapping,
  type Conversion,
  type PointError,
  type FieldLabels,
  type Table,
} from "@workspace/record-csv/coordinates"
type InputLabels = "source" | "placeholder" | "hint" | "header" | "delimiter"
type ColumnLabels = "column" | "skip" | keyof typeof separators
type FileLabels = "open" | "example" | "clear" | "readError"
type ParseErrors = "limit" | "invalid"
type OutputLabels = "type" | "preview" | "points" | "partial" | "prompt"
type Actions = "download" | "copy" | "copied" | "failed"
type Labels = InputLabels | ColumnLabels | FileLabels | OutputLabels | Actions

const mime = {
  gpx: "application/gpx+xml",
  kml: "application/vnd.google-earth.kml+xml",
}
const select =
  "h-10 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-sm dark:scheme-dark"
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const separators = { auto: "", comma: ",", tab: "\t", semicolon: ";" }
async function decode(file: File) {
  if (file.size > 2 ** 21) throw new Error("size")
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
}
export function CoordinateCsvConverter<Kind extends string, E extends string>({
  lang,
  messages: m,
  example,
  format,
  kinds,
  convert,
}: {
  lang: string
  messages: FieldLabels &
    Record<Labels | ParseErrors | Kind | PointError | E, string>
  example: string
  format: keyof typeof mime
  kinds: readonly [Kind, ...Kind[]]
  convert: (table: Table, mapping: Mapping, kind: Kind) => Conversion<E>
}) {
  const id = useId()
  const [source, setSource] = useState("")
  const [kind, setKind] = useState<Kind>(kinds[0])
  const [delimiter, setDelimiter] = useState("")
  const [header, setHeader] = useState<boolean>()
  const [overrides, setOverrides] = useState<Partial<Mapping>>({})
  const [status, setStatus] = useState<"pending" | "failed">()
  const file = useTextFileImport(decode)
  const { table, error } = useMemo(
    () => parse(source, m, delimiter, header),
    [source, m, delimiter, header]
  )
  const mapping = table && { ...table.mapping, ...overrides }
  const result =
    !status && table && mapping ? convert(table, mapping, kind) : undefined
  const xml = result?.xml ?? ""
  const issue = error
    ? m[error]
    : result?.error
      ? m[result.error].replace("{row}", result.row?.toLocaleString(lang) ?? "")
      : ""
  function resetColumns() {
    setOverrides({})
    setHeader(undefined)
    setDelimiter("")
  }
  function edit(text: string) {
    file.cancel()
    setStatus(undefined)
    setSource(text)
  }
  function replace(text: string) {
    edit(text)
    resetColumns()
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <div className={panel}>
        <label className="font-medium" htmlFor={id}>
          {m.source}
        </label>
        <div className="flex flex-wrap gap-2">
          <ToolOpenTextFile
            accept=".csv,.tsv,.txt"
            size="sm"
            label={m.open}
            onFile={(f) => {
              setStatus("pending")
              void file.read(f, replace, () => setStatus("failed"))
            }}
          />
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => replace(example)}
          >
            {m.example}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => replace("")}
          >
            {m.clear}
          </Button>
        </div>
        {status === "failed" && (
          <p role="alert" className="text-sm text-destructive">
            {m.readError}
          </p>
        )}
        <Textarea
          id={id}
          data-coordinate-csv-editor=""
          dir="ltr"
          spellCheck={false}
          placeholder={m.placeholder}
          className="field-sizing-fixed h-44 resize-y font-mono text-sm whitespace-pre placeholder:font-sans"
          value={source}
          onPaste={(event) => {
            const el = event.currentTarget
            if (
              el.value &&
              el.selectionEnd - el.selectionStart === el.value.length
            )
              resetColumns()
          }}
          onChange={(e) =>
            e.target.value ? edit(e.target.value) : replace("")
          }
        />
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <label className="flex min-w-0 flex-wrap items-center gap-2 text-sm font-medium">
          {m.delimiter}
          <select
            className={select + " max-w-48"}
            value={delimiter}
            onChange={(e) => {
              setDelimiter(e.target.value)
              setOverrides({})
            }}
          >
            {Object.entries(separators).map(([key, value]) => (
              <option key={key} value={value}>
                {m[key as keyof typeof separators]}
              </option>
            ))}
          </select>
        </label>
        {table && mapping && (
          <>
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="size-4 shrink-0 accent-primary dark:scheme-dark"
                checked={table.header}
                onChange={(e) => {
                  setHeader(e.target.checked)
                  setOverrides({})
                }}
              />
              {m.header}
            </label>
            <div className="grid min-w-0 grid-cols-2 gap-3">
              {fields
                .filter((key) => m[key])
                .map((key) => (
                  <label
                    key={key}
                    className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2 text-sm font-medium"
                  >
                    <span className="self-end">{m[key]}</span>
                    <select
                      className={select}
                      value={mapping[key]}
                      onChange={(e) =>
                        setOverrides({
                          ...overrides,
                          [key]: Number(e.target.value),
                        })
                      }
                    >
                      <option value={-1}>
                        {key === "latitude" || key === "longitude"
                          ? "—"
                          : m.skip}
                      </option>
                      {table.columns.map((name, i) => (
                        <option key={i} value={i}>
                          {(i + 1).toLocaleString(lang)} ·{" "}
                          {name.trim().slice(0, 80) || m.column}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
            </div>
          </>
        )}
      </div>
      <div className={panel + " bg-muted/30"}>
        <label className="grid min-w-0 gap-2 font-medium">
          {m.type}
          <select
            className={select}
            value={kind}
            onChange={(e) => setKind(e.target.value as Kind)}
          >
            {kinds.map((k) => (
              <option value={k} key={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </label>
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-2"
        >
          <h2 className="font-medium">{m.preview}</h2>
          {result?.count && (
            <span className="text-sm text-muted-foreground">
              {m.points} · {result.count.toLocaleString(lang)}
            </span>
          )}
        </div>
        {xml ? (
          <Textarea
            aria-label={m.preview}
            dir="ltr"
            readOnly
            spellCheck={false}
            value={result?.preview}
            className="field-sizing-fixed h-80 min-w-0 resize-y bg-background font-mono text-xs leading-5 whitespace-pre-wrap md:text-xs"
          />
        ) : (
          <p
            role="status"
            className={
              issue
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {issue || m.prompt}
          </p>
        )}
        {result?.count && result.count > previewLimit && (
          <p className="text-sm text-muted-foreground">{m.partial}</p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            disabled={!xml}
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() =>
              downloadBlob(
                new Blob([xml], { type: mime[format] }),
                kind + "." + format
              )
            }
          >
            <Download aria-hidden="true" />
            {m.download}
          </Button>
          <ToolCopyButton
            value={xml}
            key={xml}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 max-w-full whitespace-normal"
          />
        </div>
      </div>
    </div>
  )
}
