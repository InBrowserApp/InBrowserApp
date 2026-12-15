import { useId, useState } from "react"
import { CopyTableButton } from "@workspace/ui/components/tool/copy-table-button"
import { ToolOpenTextFile } from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  ArrowLeftRight,
  Download,
  Eraser,
  FileText,
  Sparkles,
  Table2,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Request, Result } from "./core/transpose"
import type Messages from "./messages/en.json"

const separators = {
  auto: "",
  comma: ",",
  tab: "\t",
  semicolon: ";",
  pipe: "|",
}
const panel =
  "grid min-w-0 grid-cols-1 gap-3 rounded-xl border bg-card p-4 sm:p-5"
const actions =
  "flex flex-wrap items-center gap-2 [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"
type State = Result | { kind: "busy" }

function tablePreview(rows: string[][]) {
  const size = 8
  const chars = 160
  let clipped = rows.length > size || (rows[0]?.length ?? 0) > size
  const preview = rows.slice(0, size).map((row) =>
    row.slice(0, size).map((cell) => {
      if (cell.length <= chars) return cell
      clipped = true
      return cell.slice(0, chars).replace(/[\ud800-\udbff]$/, "") + "…"
    })
  )
  return { preview, clipped }
}

export default function CsvTransposer({
  lang,
  messages: m,
}: Readonly<{ lang: string; messages: typeof Messages }>) {
  const id = useId()
  const [source, setSource] = useState<string | File>("")
  const [separator, setSeparator] = useState("")
  const [state, setState] = useState<State | null>(null)
  const task = useWorkerTask<Request, Result>(
    () =>
      new Worker(new URL("./transpose.worker.ts", import.meta.url), {
        type: "module",
      })
  )

  function edit(text: string) {
    task.cancel()
    setState(null)
    setSource(text)
  }

  function run(input = source, delimiter = separator) {
    setSource(input)
    setSeparator(delimiter)
    setState({ kind: "busy" })
    task.run({ source: input, separator: delimiter }, setState, () =>
      setState({ kind: "failed" })
    )
  }

  const result = state?.kind === "success" ? state : null
  const error =
    state && state.kind !== "success" && state.kind !== "busy"
      ? state.kind === "tooLarge"
        ? m.tooLarge.replace("{limit}", state.limit.toLocaleString(lang))
        : m[state.kind]
      : ""
  const rows = result?.rows ?? []
  const { preview, clipped } = tablePreview(rows)
  const inputColumns = rows.length.toLocaleString(lang)
  const inputRows = rows[0]?.length.toLocaleString(lang)
  const format = result?.delimiter === "\t" ? "TSV" : "CSV"
  const name =
    typeof source === "string" ? "table" : source.name.replace(/\.[^.]+$/, "")
  const ActionIcon = source ? Eraser : Sparkles
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div
        className={panel + " self-start"}
        onDragOver={(e) => {
          if (e.dataTransfer.types.includes("Files")) e.preventDefault()
        }}
        onDrop={(e) => {
          const file = e.dataTransfer.files[0]
          if (file) {
            e.preventDefault()
            run(file)
          }
        }}
      >
        <div className={actions + " justify-between"}>
          <span id={id + "source"} className="font-medium">
            {m.source}
          </span>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => {
              if (source) {
                edit("")
                setSeparator("")
              } else run(m.items, "")
            }}
          >
            <ActionIcon data-icon="inline-start" />
            {source ? m.clear : m.example}
          </Button>
        </div>
        {typeof source === "string" ? (
          <Textarea
            aria-labelledby={id + "source"}
            className="field-sizing-fixed h-36 resize-y font-mono leading-relaxed sm:h-44"
            dir={source ? "auto" : undefined}
            value={source}
            placeholder={m.placeholder}
            spellCheck={false}
            onChange={(e) => edit(e.currentTarget.value)}
          />
        ) : (
          <div className="flex min-w-0 items-center gap-2 rounded-lg border p-3">
            <FileText className="size-5 shrink-0" aria-hidden="true" />
            <bdi className="[overflow-wrap:anywhere]">{source.name}</bdi>
          </div>
        )}
        <div className={actions + " justify-between"}>
          <ToolOpenTextFile
            accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values,text/plain"
            label={m.open}
            onFile={(file) => run(file)}
          />
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <Label htmlFor={id + "sep"}>{m.separator}</Label>
            <select
              id={id + "sep"}
              className="h-10 max-w-full rounded-lg border border-input bg-background px-2 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:scheme-dark"
              value={separator}
              onChange={(event) => {
                const value = event.currentTarget.value
                if (state) run(source, value)
                else setSeparator(value)
              }}
            >
              {Object.entries(separators).map(([key, value]) => (
                <option key={key} value={value}>
                  {m[key as keyof typeof separators]}
                </option>
              ))}
            </select>
          </div>
        </div>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        {typeof source === "string" && (
          <Button
            type="button"
            className="h-auto min-h-11 whitespace-normal"
            disabled={!source || state?.kind === "busy"}
            onClick={() => run()}
          >
            <ArrowLeftRight data-icon="inline-start" />
            {m.transpose}
          </Button>
        )}
      </div>
      <div className={panel + " grid-rows-[auto_1fr_auto] bg-muted/30"}>
        <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
          <span id={id + "result"} className="font-medium">
            {m.result}
          </span>
          <span role="status" className="text-sm text-muted-foreground">
            {result ? (
              <>
                {m.dimensions}{" "}
                <bdi
                  dir="ltr"
                  className="ms-1 font-medium text-foreground tabular-nums"
                >
                  {inputRows} × {inputColumns} → {inputColumns} × {inputRows}
                </bdi>
              </>
            ) : state?.kind === "busy" ? (
              m.busy
            ) : (
              ""
            )}
          </span>
        </div>
        {result ? (
          <div className="min-w-0">
            <div
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keep wide previews keyboard-scrollable.
              tabIndex={0}
              role="region"
              aria-labelledby={id + "result"}
              className="max-h-64 overflow-auto rounded-lg border bg-background focus-visible:outline-ring"
            >
              <table
                aria-labelledby={id + "result"}
                className="w-full border-collapse text-sm tabular-nums"
              >
                <tbody>
                  {preview.map((row, i) => (
                    <tr key={i} className="border-b last:border-0">
                      {row.map((cell, j) => (
                        <td
                          key={j}
                          className="h-10 min-w-16 border-e px-3 py-2 align-top whitespace-pre-wrap last:border-0"
                        >
                          <span
                            dir="auto"
                            className="block max-w-52 [overflow-wrap:anywhere]"
                          >
                            {cell}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {clipped && (
              <p className="mt-2 text-sm text-muted-foreground">{m.preview}</p>
            )}
          </div>
        ) : (
          <div className="grid min-h-32 content-center justify-items-center gap-3 rounded-lg border border-dashed p-5 text-center text-sm text-balance text-muted-foreground">
            <Table2 aria-hidden="true" className="size-7" />
            {m.empty}
          </div>
        )}
        <div className={actions + " [&_button]:grow"}>
          <CopyTableButton
            key={result ? "ready" : "idle"}
            rows={() => rows}
            messages={m}
            disabled={!result}
          />
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={!result}
            onClick={() =>
              result &&
              downloadBlob(
                result.blob,
                name + "-transposed." + format.toLowerCase()
              )
            }
          >
            <Download data-icon="inline-start" />
            {m.download.replace("{format}", format)}
          </Button>
        </div>
      </div>
    </div>
  )
}
