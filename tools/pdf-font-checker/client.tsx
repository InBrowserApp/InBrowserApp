import { useMemo, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { FileText, LoaderCircle } from "@workspace/ui/icons"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Font, Reply } from "./read"
import type english from "./messages/en.json"
export type Messages = typeof english

type Props = { lang: string; messages: Messages }
const button = "h-auto min-h-11 max-w-full whitespace-normal"
export default function Client({ lang, messages: m }: Props) {
  const [name, setName] = useState("")
  const [reply, setReply] = useState<Reply>()
  const task = useWorkerTask<File, Reply>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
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
        accept=".pdf,application/pdf"
        formats="PDF"
        labels={m}
        icon={FileText}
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
          <List rows={reply} lang={lang} messages={m} />
        ) : (
          <p role="status" className="text-sm">
            {m.empty}
          </p>
        ))}
    </div>
  )
}
function pageList(pages: number[]) {
  const ranges: string[] = []
  for (let i = 0; i < pages.length; i++) {
    const start = pages[i]!
    while (pages[i + 1] === pages[i]! + 1) i++
    const end = pages[i]!
    ranges.push(start === end ? String(start) : start + "–" + end)
  }
  return ranges.join(", ")
}

const batchSize = 50
function List({ rows, lang, messages: m }: Props & { rows: Font[] }) {
  const [query, setQuery] = useState("")
  const [shown, setShown] = useState(batchSize)
  const matches = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return rows
    return rows.filter((row) => row.name.toLowerCase().includes(term))
  }, [rows, query])
  const numbers = new Intl.NumberFormat(lang)
  function details(row: Font) {
    return [
      row.type || m.unknown,
      m.subset + ": " + (row.subset ? m.yes : m.no),
      "ToUnicode: " + (row.unicode ? m.yes : m.no),
    ]
  }
  return (
    <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-medium" aria-live="polite">
          {m.count} ·{" "}
          <bdi dir="ltr">
            {query.trim() && numbers.format(matches.length) + " / "}
            {numbers.format(rows.length)}
          </bdi>
        </h2>
        <ToolCopyButton
          key={query}
          disabled={!matches.length}
          className={button}
          value={() =>
            matches
              .map((row) =>
                [
                  row.name,
                  m[row.status],
                  ...details(row),
                  m.pages + ": " + pageList(row.pages),
                ].join(" · ")
              )
              .join("\n")
          }
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.copyFailed}
        />
      </div>
      {rows.length > 1 && (
        <Input
          type="search"
          className="h-11"
          aria-label={m.search}
          placeholder={m.search}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setShown(batchSize)
          }}
        />
      )}
      <p className="text-sm text-muted-foreground">{m.note}</p>
      {matches.length === 0 && <p role="status">{m.none}</p>}
      <ul className="divide-y">
        {matches.slice(0, shown).map((row, i) => {
          return (
            <li key={i} className="grid gap-1.5 py-3 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <bdi className="min-w-0 font-mono text-base font-medium">
                  {row.name}
                </bdi>
                <span
                  className={
                    row.status === "missing"
                      ? "font-medium text-destructive"
                      : "rounded-md bg-muted px-2 py-1 font-medium"
                  }
                >
                  {m[row.status]}
                </span>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground">
                {details(row).map((text, j) => (
                  <bdi key={j}>{text}</bdi>
                ))}
              </div>
              <p>
                {m.pages} · <bdi dir="ltr">{pageList(row.pages)}</bdi>
              </p>
            </li>
          )
        })}
      </ul>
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
