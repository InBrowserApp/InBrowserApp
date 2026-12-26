import { useMemo, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Download, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { csvPreview } from "@workspace/record-csv/preview"
import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"

type Cell = { sheet: string; address: string }
type Messages = Record<
  | "all"
  | "busy"
  | "cancel"
  | "cell"
  | "changeFile"
  | "chooseFile"
  | "copied"
  | "copy"
  | "copyAll"
  | "copyFailed"
  | "count"
  | "download"
  | "dropHint"
  | "empty"
  | "failed"
  | "hint"
  | "limit"
  | "more"
  | "none"
  | "privacy"
  | "search"
  | "sheet",
  string
>
type Props<Row extends Cell> = {
  lang: string
  messages: Messages
  worker: () => Worker
  icon: LucideIcon
  suffix: string
  headers: string[]
  fields: (row: Row) => string[]
  text: (row: Row) => string
  children: (row: Row) => ReactNode
}
const button = "h-auto min-h-11 max-w-full whitespace-normal"
export function WorkbookExtractor<Row extends Cell>(props: Props<Row>) {
  const { messages: m, worker, icon } = props
  type Reply = Row[] | "limit" | "failed"
  const [name, setName] = useState("")
  const [reply, setReply] = useState<Reply>()
  const task = useWorkerTask<File, Reply>(worker)
  function open(file: File) {
    setName(file.name)
    setReply(undefined)
    task.run(file, setReply, () => setReply("failed"))
  }
  return (
    <div
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
      data-suppress-language-suggestion={!!name || undefined}
    >
      <FileDropPicker
        compactName
        name={name}
        onFile={open}
        accept=".xlsx,.xlsm"
        formats="XLSX · XLSM"
        labels={m}
        icon={icon}
      />
      <p className="text-center text-sm text-muted-foreground">{m.hint}</p>
      {name &&
        (!reply ? (
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span role="status" className="flex items-center gap-2 text-sm">
              <LoaderCircle className="size-4 motion-safe:animate-spin" />
              {m.busy}
            </span>
            <Button
              variant="outline"
              className={button}
              onClick={() => {
                task.cancel()
                setName("")
              }}
            >
              {m.cancel}
            </Button>
          </div>
        ) : typeof reply === "string" ? (
          <p role="alert" className="text-sm text-destructive">
            {m[reply]}
          </p>
        ) : reply.length ? (
          <List {...props} name={name} rows={reply} />
        ) : (
          <p role="status" className="text-sm">
            {m.empty}
          </p>
        ))}
    </div>
  )
}
const batchSize = 50
function List<Row extends Cell>({
  fields,
  text,
  headers,
  suffix,
  children,
  rows,
  name,
  lang,
  messages: m,
}: Props<Row> & { rows: Row[]; name: string }) {
  const multiple = rows.length > 1
  const [search, setSearch] = useState("")
  const [sheet, setSheet] = useState("")
  const [shown, setShown] = useState(batchSize)
  const sheets = useMemo(() => [...new Set(rows.map((r) => r.sheet))], [rows])
  const matches = useMemo(() => {
    const query = search.trim()
    const term = query.toLocaleLowerCase(lang)
    const address = query.toLowerCase()
    if (!term && !sheet) return rows
    return rows.filter(
      (r) =>
        (!sheet || r.sheet === sheet) &&
        (!term ||
          r.address.toLowerCase().includes(address) ||
          fields(r).some((value) =>
            value.toLocaleLowerCase(lang).includes(term)
          ))
    )
  }, [sheet, search, rows, fields, lang])
  function download() {
    // A spreadsheet using a different delimiter can split inside quoted CSV fields.
    const guard = (value: string) =>
      value.replace(
        /([;\t\r\n])(?=[\p{Default_Ignorable_Code_Point}\p{Zs}]*[=+@\-＝＋＠－])/gu,
        "$1'"
      )
    const { csv } = csvPreview([
      [m.sheet, m.cell, ...headers],
      ...matches.map((r) => [r.sheet, r.address, ...fields(r)].map(guard)),
    ])
    const stem = name.replace(/\.xls[xm]$/i, "") || "excel"
    const filename = fitDownloadName(stem, suffix.length) + suffix
    downloadBlob(
      new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
      filename
    )
  }
  return (
    <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-medium" aria-live="polite">
          {m.count} ·{" "}
          <bdi dir="ltr">
            {multiple && matches.length.toLocaleString(lang) + " / "}
            {rows.length.toLocaleString(lang)}
          </bdi>
        </h2>
        <div className="flex flex-wrap gap-2">
          {multiple && (
            <ToolCopyButton
              key={JSON.stringify([sheet, search])}
              disabled={!matches.length}
              value={() => matches.map(text).join("\n")}
              copyLabel={m.copyAll}
              copiedLabel={m.copied}
              failedLabel={m.copyFailed}
              className={button}
            />
          )}
          <Button
            className={button}
            disabled={!matches.length}
            onClick={download}
          >
            <Download />
            {m.download}
          </Button>
        </div>
      </div>
      {multiple && (
        <div className="flex flex-col gap-3 sm:flex-row">
          {sheets.length > 1 && (
            <select
              className="min-h-11 max-w-full min-w-0 rounded-md border border-input bg-background px-3 text-sm sm:max-w-2/5"
              aria-label={m.sheet}
              value={sheet}
              onChange={(e) => {
                setSheet(e.target.value)
                setShown(batchSize)
              }}
            >
              <option value="">{m.all}</option>
              {sheets.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          )}
          <Input
            type="search"
            dir="auto"
            aria-label={m.search}
            placeholder={m.search}
            className="h-11 sm:flex-1"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setShown(batchSize)
            }}
          />
        </div>
      )}
      {!matches.length ? (
        <p role="status" className="text-sm text-muted-foreground">
          {m.none}
        </p>
      ) : (
        <ol className="divide-y">
          {matches.slice(0, shown).map((r, index) => (
            <li
              key={index}
              className="grid grid-cols-[1fr_auto] items-center gap-2 py-3 first:pt-0 last:pb-0"
            >
              <div className="grid min-w-0 gap-1 text-sm">
                <div className="flex flex-wrap items-center gap-2 font-medium">
                  <bdi>{r.sheet}</bdi>
                  <code dir="ltr" className="rounded bg-muted px-2 py-0.5">
                    {r.address}
                  </code>
                </div>
                {children(r)}
              </div>
              <ToolCopyButton
                key={text(r)}
                size="icon-sm"
                className="size-11"
                value={text(r)}
                ariaLabel={m.copy + " " + r.sheet + "!" + r.address}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.copyFailed}
              />
            </li>
          ))}
        </ol>
      )}
      {shown < matches.length && (
        <Button
          variant="outline"
          className={button}
          onClick={() => setShown(shown + batchSize)}
        >
          {m.more}
        </Button>
      )}
    </section>
  )
}
