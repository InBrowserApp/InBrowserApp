import { example } from "./example"
import { useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import {
  channelId,
  feed,
  opml,
  type List,
  type Result,
} from "./core/subscriptions"
import type english from "./messages/en.json"
import { Input } from "@workspace/ui/components/ui/input"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

export type Messages = typeof english
const pageSize = 50
function focusNext(input: HTMLInputElement | null) {
  input?.focus()
}
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
type Props = { messages: Messages; lang: string }

export default function YouTubeSubscriptions({ messages: m, lang }: Props) {
  const openButton = useRef<HTMLButtonElement>(null)
  const [name, setName] = useState("")
  const [result, setResult] = useState<Result | "loading">()
  const { run, cancel } = useWorkerTask<File, Result>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function open(file: File) {
    setName(file.name)
    setResult("loading")
    run(file, setResult, () => setResult("invalid"))
  }
  const clear = (
    <Button
      variant="ghost"
      className="h-auto min-h-10 max-w-full whitespace-normal"
      onClick={() => {
        cancel()
        openButton.current?.focus()
        setName("")
        setResult(undefined)
      }}
    >
      {m.clear}
    </Button>
  )
  return (
    <div className="grid grid-cols-1 gap-4">
      <FileDropPicker
        name={name}
        compactName
        buttonRef={openButton}
        accept=".csv,text/csv"
        labels={{ ...m, privacy: name ? undefined : m.hint }}
        formats="CSV · UTF-8 · 4 MiB"
        onFile={open}
        example={{
          label: m.example,
          onClick: () => {
            openButton.current?.focus()
            open(new File([example], "example.csv"))
          },
        }}
      />
      {typeof result === "string" && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          {result === "loading" ? (
            <p role="status">{m.loading}</p>
          ) : (
            <p role="alert" className="text-destructive">
              {m[result]}
            </p>
          )}
          {clear}
        </div>
      )}
      {typeof result === "object" && (
        <Report data={result} lang={lang} messages={m}>
          {clear}
        </Report>
      )}
    </div>
  )
}

const action = "min-h-10 h-auto max-w-full whitespace-normal"
function Report({
  data,
  lang,
  messages: m,
  children,
}: Props & { data: List; children: React.ReactNode }) {
  const [query, setQuery] = useState("")
  const [count, setCount] = useState(pageSize)
  const [selected, setSelected] = useState(
    () => new Set(data.channels.map((c) => c.id))
  )
  const search = query.trim()
  const needle = search.toLocaleLowerCase(lang)
  const idPart = search.toLowerCase()
  const matches = !search
    ? data.channels
    : channelId.test(search)
      ? data.channels.filter(({ id }) => id === search)
      : data.channels.filter(
          ({ id, title }) =>
            title.toLocaleLowerCase(lang).includes(needle) ||
            id.toLowerCase().includes(idPart)
        )
  const chosen = () => data.channels.filter((c) => selected.has(c.id))
  function select(ids: string[], checked: boolean) {
    const next = new Set(selected)
    for (const id of ids)
      if (checked) next.add(id)
      else next.delete(id)
    setSelected(next)
  }
  const all = matches.every((c) => selected.has(c.id))
  return (
    <section className={panel}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 aria-live="polite" className="font-medium">
          {m.selected} ·{" "}
          <bdi dir="ltr">
            {selected.size.toLocaleString(lang)} /{" "}
            {data.channels.length.toLocaleString(lang)}
          </bdi>
        </h2>
        {children}
      </div>
      {(data.duplicates > 0 || data.skipped > 0) && (
        <p className="text-sm text-muted-foreground">
          {m.duplicates} · {data.duplicates.toLocaleString(lang)}　{m.skipped} ·{" "}
          {data.skipped.toLocaleString(lang)}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <Button
          className={action}
          disabled={!selected.size}
          onClick={() =>
            downloadBlob(
              new Blob([opml(chosen())], { type: "text/x-opml;charset=utf-8" }),
              "youtube-subscriptions.opml"
            )
          }
        >
          <Download />
          {m.download}
        </Button>
        <ToolCopyButton
          key={selected.size}
          className={action}
          disabled={!selected.size}
          value={() => chosen().map(feed).join("\n")}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </div>
      <p className="text-sm text-muted-foreground">{m.note}</p>
      <div className="flex flex-wrap items-end gap-2">
        <label className="grid min-w-0 grow basis-60 gap-2 text-sm font-medium">
          {m.search}
          <Input
            className="h-10 font-normal md:text-base"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setCount(pageSize)
            }}
          />
        </label>
        <Button
          variant="outline"
          className={action}
          disabled={!matches.length}
          onClick={() =>
            select(
              matches.map((c) => c.id),
              !all
            )
          }
        >
          {all ? m.deselect : m.select}
        </Button>
      </div>
      <div className="grid min-w-0 gap-x-4 sm:grid-cols-2">
        {matches.slice(0, count).map(({ id, title }, index) => (
          <label
            key={id}
            className="flex min-w-0 cursor-pointer items-center gap-3 border-t py-3"
          >
            <input
              type="checkbox"
              ref={
                count > pageSize && index === count - pageSize
                  ? focusNext
                  : undefined
              }
              className="size-5 shrink-0 accent-primary"
              checked={selected.has(id)}
              onChange={(e) => select([id], e.target.checked)}
            />
            <span className="grid min-w-0 gap-1">
              <bdi className="font-medium wrap-anywhere">{title}</bdi>
              {title !== id && (
                <bdi dir="ltr" className="text-xs text-muted-foreground">
                  {id}
                </bdi>
              )}
            </span>
          </label>
        ))}
      </div>
      {!matches.length && <p role="status">{m.none}</p>}
      {matches.length > count && (
        <Button
          variant="outline"
          className={action}
          onClick={() => setCount(count + pageSize)}
        >
          {m.more} ·{" "}
          <bdi>
            {count.toLocaleString(lang)} / {matches.length.toLocaleString(lang)}
          </bdi>
        </Button>
      )}
    </section>
  )
}
