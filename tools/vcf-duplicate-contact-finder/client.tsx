import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { ContactRound, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { exportBook, type Book } from "./core/contacts"
import type english from "./messages/en.json"
export type Messages = typeof english
const sample = [
  "FN:Alex Rivera\nEMAIL:alex@example.org\nTEL:+1 (202) 555-0142\nORG:Studio North",
  "FN:Alex R.\nEMAIL:Alex@example.org",
  "FN:Sam Rivera\nTEL:tel:+12025550142\nEMAIL:sam@example.org",
  "FN:Mei Chen\nEMAIL:mei@example.org",
]
  .map((fields) => "BEGIN:VCARD\nVERSION:3.0\n" + fields + "\nEND:VCARD\n")
  .join("")
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const line = "flex flex-wrap items-center justify-between gap-2"
const batch = 40
type Status = "invalid" | "large" | "none"
export default function DuplicateContacts({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const open = useRef<HTMLButtonElement>(null)
  const [name, setName] = useState("")
  const [status, setStatus] = useState<Status | "reading">()
  const [book, setBook] = useState<Book>()
  const { run, cancel } = useWorkerTask<File, Book | Status>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function load(file?: File) {
    setBook(undefined)
    setName(file?.name ?? "")
    setStatus(file ? "reading" : undefined)
    open.current?.focus()
    if (!file) {
      cancel()
      return
    }
    run(
      file,
      (result) => {
        if (typeof result === "string") return setStatus(result)
        setBook(result)
        setStatus(undefined)
      },
      () => setStatus("invalid")
    )
  }
  const error = status === "invalid" || status === "large"
  return (
    <div className="grid grid-cols-1 gap-4 wrap-anywhere">
      <FileDropPicker
        buttonRef={open}
        compactName
        name={name}
        accept=".vcf,.vcard,text/vcard,text/x-vcard"
        formats="VCF · UTF-8 · 16 MiB"
        icon={ContactRound}
        labels={{ ...m, privacy: name ? undefined : m.hint }}
        onFile={load}
        example={{
          label: m.example,
          onClick: () => load(new File([sample], "example.vcf")),
        }}
      />
      {name && (
        <div className={line}>
          <p
            role={error ? "alert" : "status"}
            className={
              error
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {status ? m[status] : m.hint}
          </p>
          <Button className={action} variant="ghost" onClick={() => load()}>
            {m.clear}
          </Button>
        </div>
      )}
      {book && <Review book={book} m={m} lang={lang} />}
    </div>
  )
}

function Review({ book, m, lang }: { book: Book; m: Messages; lang: string }) {
  const [index, setIndex] = useState(0)
  const [limit, setLimit] = useState(batch)
  const [excluded, setExcluded] = useState(new Set<number>())
  const group = book.groups[index]!
  const n = new Intl.NumberFormat(lang).format
  const kept = book.cards.length - excluded.size
  function go(i: number) {
    setIndex(i)
    setLimit(batch)
  }
  const stats = [
    [m.total, book.cards.length],
    [m.matches, book.matches],
    [m.excluded, excluded.size],
    [m.kept, kept],
  ] as const
  return (
    <>
      <dl
        aria-live="polite"
        className="grid grid-cols-2 gap-3 rounded-xl border bg-muted/30 p-4 sm:grid-cols-4"
      >
        {stats.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="text-xl font-semibold tabular-nums">{n(value)}</dd>
          </div>
        ))}
      </dl>
      <div className={line}>
        <Button
          className={action}
          variant="outline"
          disabled={!index}
          onClick={() => go(index - 1)}
        >
          {m.previous}
        </Button>
        <span className="text-sm" role="status">
          {m.group
            .replace("{current}", n(index + 1))
            .replace("{total}", n(book.groups.length))}
        </span>
        <Button
          className={action}
          variant="outline"
          disabled={index === book.groups.length - 1}
          onClick={() => go(index + 1)}
        >
          {m.next}
        </Button>
      </div>
      <section className="grid min-w-0 gap-3">
        <h2 className="flex flex-wrap items-baseline gap-2 font-medium">
          {m[group.kind]}{" "}
          <bdi dir="ltr" className="text-lg font-semibold">
            {group.value}
          </bdi>
        </h2>
        <p className="text-sm text-muted-foreground">{m.note}</p>
        <div className="grid gap-3 md:grid-cols-2">
          {group.ids.slice(0, limit).map((id) => {
            const card = book.cards[id]!
            const values = [...card.emails, ...card.phones]
            const label = m.card.replace("{number}", n(id + 1))
            const removed = excluded.has(id)
            return (
              <article
                key={id}
                className={
                  "grid min-w-0 grid-rows-[auto_1fr_auto] gap-2 rounded-xl border p-4 " +
                  (removed ? "border-destructive bg-destructive/5" : "bg-card")
                }
              >
                <h3 className="flex flex-wrap items-baseline gap-2">
                  <span className="text-sm text-muted-foreground">{label}</span>
                  <bdi className="font-semibold">{card.name}</bdi>
                </h3>
                <div className="grid min-w-0 content-start gap-1 text-sm">
                  {card.company && <bdi>{card.company}</bdi>}
                  {values.slice(0, 6).map((value, i) => (
                    <bdi dir="ltr" key={i}>
                      {value}
                    </bdi>
                  ))}
                  {values.length > 6 && (
                    <details>
                      <summary className="cursor-pointer py-2 font-medium">
                        +{n(values.length - 6)}
                      </summary>
                      <bdi dir="ltr" className="block whitespace-pre-wrap">
                        {values.slice(6).join("\n")}
                      </bdi>
                    </details>
                  )}
                </div>
                <label className="flex min-h-11 cursor-pointer items-center gap-2 border-t pt-2 text-sm font-medium">
                  <input
                    type="checkbox"
                    className="size-5 shrink-0 accent-destructive"
                    checked={removed}
                    onChange={() => {
                      const next = new Set(excluded)
                      if (removed) next.delete(id)
                      else next.add(id)
                      setExcluded(next)
                    }}
                  />
                  {m.exclude}
                  <span className="sr-only">
                    {label} {card.name}
                  </span>
                </label>
              </article>
            )
          })}
        </div>
        {limit < group.ids.length && (
          <Button
            variant="outline"
            className={action}
            onClick={() => setLimit(limit + batch)}
          >
            {m.more}
          </Button>
        )}
      </section>
      {!kept && (
        <p role="alert" className="text-sm text-destructive">
          {m.empty}
        </p>
      )}
      <div className={line}>
        <Button
          className={action}
          variant="ghost"
          disabled={!excluded.size}
          onClick={() => setExcluded(new Set())}
        >
          {m.restore}
        </Button>
        <Button
          className={action}
          disabled={!kept}
          onClick={() =>
            downloadBlob(exportBook(book, excluded), "contacts.vcf")
          }
        >
          <Download />
          {m.download}
        </Button>
      </div>
    </>
  )
}
