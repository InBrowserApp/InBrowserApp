import { useState, useEffect, useRef, useMemo } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { FileText, Download, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { csvPreview, guardCsvDelimiters } from "@workspace/record-csv/preview"
import type { Change, Result } from "./extract"
import type english from "./messages/en.json"
export type Messages = typeof english
type Props = { lang: string; messages: Messages }
const button = "h-auto min-h-11 max-w-full whitespace-normal"
export default function Client({ lang, messages: m }: Props) {
  const picker = useRef<HTMLButtonElement>(null)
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
  function clear() {
    active.current?.abort()
    setSource(undefined)
    picker.current?.focus()
  }
  const result = source?.result
  return (
    <div
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
      data-suppress-language-suggestion={!!source || undefined}
    >
      <FileDropPicker
        buttonRef={picker}
        compactName
        name={source?.name ?? ""}
        onFile={open}
        accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        formats="DOCX"
        labels={m}
        icon={FileText}
      />
      {!source && (
        <p className="text-center text-sm text-muted-foreground">{m.hint}</p>
      )}
      {result && (typeof result === "string" || !result.length) && (
        <Button
          variant="outline"
          className={button + " justify-self-center"}
          onClick={clear}
        >
          {m.clear}
        </Button>
      )}
      {source &&
        (!result ? (
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span role="status" className="flex items-center gap-2 text-sm">
              <LoaderCircle className="size-4 motion-safe:animate-spin" />
              {m.busy}
            </span>
            <Button variant="outline" className={button} onClick={clear}>
              {m.cancel}
            </Button>
          </div>
        ) : typeof result === "string" ? (
          <p role="alert" className="text-sm text-destructive">
            {m[result]}
          </p>
        ) : result.length ? (
          <List
            clear={clear}
            changes={result}
            name={source.name}
            messages={m}
            lang={lang}
          />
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
  clear,
  changes,
  name,
  messages: m,
  lang,
}: Props & { changes: Change[]; name: string; clear: () => void }) {
  const [search, setSearch] = useState("")
  const [shown, setShown] = useState(batchSize)
  const matches = useMemo(() => {
    const query = search.trim().toLocaleLowerCase(lang)
    if (!query) return changes
    return changes.filter((n) =>
      [n.author, n.text, m[n.kind]].some((v) =>
        v.toLocaleLowerCase(lang).includes(query)
      )
    )
  }, [changes, lang, search, m])
  const count = (n: number) => n.toLocaleString(lang)
  function download() {
    const { csv } = csvPreview([
      [m.type, m.text, m.author, m.date, m.part, m.paragraph],
      ...matches.map((n) =>
        [m[n.kind], n.text, n.author, n.date, n.part, String(n.paragraph)].map(
          guardCsvDelimiters
        )
      ),
    ])
    const filename = fitDownloadName(
      (name.replace(/\.docx$/i, "") || "docx") + "-changes.csv"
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
            {count(matches.length)} / {count(changes.length)}
          </bdi>
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <Button className={button} variant="ghost" onClick={clear}>
            {m.clear}
          </Button>
          <ToolCopyButton
            key={search}
            disabled={!matches.length}
            className={button}
            value={() =>
              matches
                .map(
                  (n) =>
                    [
                      m[n.kind],
                      n.author,
                      n.date,
                      n.part,
                      m.paragraph + " " + n.paragraph,
                    ]
                      .filter(Boolean)
                      .join(" · ") +
                    "\n" +
                    n.text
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
      <label className="grid min-w-0 gap-1.5 text-sm font-medium">
        {m.search}
        <Input
          autoComplete="off"
          spellCheck={false}
          type="search"
          className="h-11"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            setShown(batchSize)
          }}
        />
      </label>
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
                <span
                  className={`rounded px-2 py-0.5 font-medium ${n.kind === "ins" || n.kind === "moveTo" ? "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300" : "bg-red-500/10 text-red-800 dark:text-red-300"}`}
                >
                  {m[n.kind]}
                </span>
                {n.author && (
                  <bdi className="font-medium text-foreground">{n.author}</bdi>
                )}
                {n.date && <bdi dir="ltr">{n.date}</bdi>}
              </div>
              <p dir="auto" className="whitespace-pre-wrap">
                {n.text}
              </p>
              <p className="text-xs text-muted-foreground">
                <bdi dir="ltr">{n.part}</bdi> · {m.paragraph}{" "}
                {count(n.paragraph)}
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
