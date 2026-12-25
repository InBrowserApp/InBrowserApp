import { useState, useEffect, useRef, useMemo } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { FileText, Download, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { writeCsv } from "@workspace/record-csv"
import type { Note, Result } from "./extract"
import type english from "./messages/en.json"
export type Messages = typeof english
type Props = { lang: string; messages: Messages }
const button = "h-auto min-h-11 max-w-full whitespace-normal"
export default function Client({ lang, messages: m }: Props) {
  const active = useRef<AbortController>(null)
  const [source, setSource] = useState<{ name: string; result?: Result }>()
  useEffect(() => () => active.current?.abort(), [])
  async function open(file: File) {
    active.current?.abort()
    const controller = new AbortController()
    active.current = controller
    const { name } = file
    setSource({ name })
    try {
      const { extract } = await import("./extract")
      const result = await extract(file, controller.signal)
      if (!controller.signal.aborted) setSource({ name, result })
    } catch {
      if (!controller.signal.aborted) setSource({ name, result: "failed" })
    }
  }
  const result = source?.result
  return (
    <div
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
      data-suppress-language-suggestion={!!source || undefined}
    >
      <FileDropPicker
        compactName
        name={source?.name ?? ""}
        onFile={open}
        accept=".pdf,application/pdf"
        formats="PDF"
        labels={m}
        icon={FileText}
      />
      <p className="text-center text-sm text-muted-foreground">{m.hint}</p>
      {source &&
        (!result ? (
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span role="status" className="flex items-center gap-2 text-sm">
              <LoaderCircle className="size-4 motion-safe:animate-spin" />
              {m.busy}
            </span>
            <Button
              variant="outline"
              className={button}
              onClick={() => {
                active.current?.abort()
                setSource(undefined)
              }}
            >
              {m.cancel}
            </Button>
          </div>
        ) : typeof result === "string" ? (
          <p role="alert" className="text-sm text-destructive">
            {m[result]}
          </p>
        ) : result.length ? (
          <List notes={result} name={source.name} messages={m} lang={lang} />
        ) : (
          <p role="status" className="text-sm">
            {m.empty}
          </p>
        ))}
    </div>
  )
}
const batchSize = 50
function List({
  notes,
  name,
  messages: m,
  lang,
}: Props & { notes: Note[]; name: string }) {
  const [search, setSearch] = useState("")
  const [shown, setShown] = useState(batchSize)
  const type = (n: Note) => (n.reply ? m.reply + " · " + n.type : n.type)
  const matches = useMemo(() => {
    const query = search.trim().toLocaleLowerCase(lang)
    if (!query) return notes
    const subtype = search.trim().toLowerCase()
    return notes.filter(
      (n) =>
        n.type.toLowerCase().includes(subtype) ||
        [n.author, n.comment, n.reply ? m.reply : ""].some((value) =>
          value.toLocaleLowerCase(lang).includes(query)
        )
    )
  }, [search, notes, m.reply, lang])
  const count = (n: number) => n.toLocaleString(lang)
  const page = (n: Note) => m.page + " " + count(n.page)
  function download() {
    const csv = writeCsv(
      [m.page, m.author, m.type, m.comment],
      matches.map((n) => [n.page, n.author, type(n), n.comment]),
      /^[\s\p{Cf}]*[=+@\-＝＋＠－]/u
    )
    const filename = fitDownloadName(
      (name.replace(/\.pdf$/i, "") || "pdf") + "-comments.csv"
    )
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
            {count(matches.length)} / {count(notes.length)}
          </bdi>
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <ToolCopyButton
            key={search}
            disabled={!matches.length}
            className={button}
            value={() =>
              matches
                .map(
                  (n) =>
                    [page(n), n.author, type(n)].filter(Boolean).join(" · ") +
                    "\n" +
                    n.comment
                )
                .join("\n\n")
            }
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
          />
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
      <Input
        type="search"
        aria-label={m.search}
        placeholder={m.search}
        className="h-11"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value)
          setShown(batchSize)
        }}
      />
      {!matches.length ? (
        <p role="status" className="text-sm text-muted-foreground">
          {m.none}
        </p>
      ) : (
        <ol className="divide-y">
          {matches.slice(0, shown).map((n, index) => (
            <li
              key={index}
              className="grid min-w-0 gap-1.5 py-3 first:pt-0 last:pb-0"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                <span className="rounded bg-muted px-2 py-0.5 font-medium text-foreground">
                  {page(n)}
                </span>
                {n.author && (
                  <bdi className="font-medium text-foreground">{n.author}</bdi>
                )}
                <span>{type(n)}</span>
              </div>
              <p dir="auto" className="whitespace-pre-wrap">
                {n.comment}
              </p>
            </li>
          ))}
        </ol>
      )}
      {shown < matches.length && (
        <Button
          className={button}
          variant="outline"
          onClick={() => setShown(shown + batchSize)}
        >
          {m.more}
        </Button>
      )}
    </section>
  )
}
