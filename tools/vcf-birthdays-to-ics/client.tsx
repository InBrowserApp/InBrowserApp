import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { List, Request, Result } from "./core/birthdays"
import type english from "./messages/en.json"
export type Messages = typeof english

const sample = [
  "FN:Alex Rivera\nBDAY:1990-03-05",
  "FN:Mei Chen\nBDAY:--0229",
  "FN:Sam Taylor\nBDAY:--08-20",
  "FN:Noor Hassan\nBDAY:19961214",
  "FN:Chris",
]
  .map((fields) => "BEGIN:VCARD\nVERSION:4.0\n" + fields + "\nEND:VCARD")
  .join("\n")
const button = "h-auto min-h-10 max-w-full whitespace-normal"
const batch = 100

export default function BirthdayCalendar({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const openButton = useRef<HTMLButtonElement>(null)
  const [fileName, setFileName] = useState("")
  const [list, setList] = useState<List>()
  const [status, setStatus] = useState<
    "reading" | "saving" | "failed" | "empty" | "large" | "invalid"
  >()
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [offset, setOffset] = useState(0)
  const { run, cancel } = useWorkerTask<Request, Result | "failed">(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function processFile(input: Request) {
    const saving = "selected" in input
    if (!saving) {
      setFileName(input.name)
      setList(undefined)
      setOffset(0)
    }
    setStatus(saving ? "saving" : "reading")
    run(
      input,
      (result) => {
        if (typeof result === "string") return setStatus(result)
        setStatus(undefined)
        if (result instanceof Blob) downloadBlob(result, "birthdays.ics")
        else {
          setList(result)
          setSelected(new Set(result.birthdays.keys()))
        }
      },
      () => setStatus(saving ? "failed" : "invalid")
    )
  }
  const date = new Intl.DateTimeFormat(lang, {
    month: "long",
    day: "numeric",
    calendar: "gregory",
    timeZone: "UTC",
  })
  const asDate = (day: string) => new Date("2000-" + day)
  const busy = status === "saving" || status === "reading"
  const clear = (
    <Button
      variant="ghost"
      className={button}
      onClick={() => {
        cancel()
        openButton.current?.focus()
        setFileName("")
        setList(undefined)
        setStatus(undefined)
      }}
    >
      {m.clear}
    </Button>
  )
  const all = list?.birthdays.length === selected.size
  return (
    <div className="grid grid-cols-1 gap-4 wrap-anywhere">
      <FileDropPicker
        name={fileName}
        compactName
        buttonRef={openButton}
        accept=".vcf,.vcard,text/vcard,text/x-vcard"
        labels={{ ...m, privacy: fileName ? undefined : m.hint }}
        formats="VCF · UTF-8 · 8 MiB"
        onFile={processFile}
        example={{
          label: m.example,
          onClick: () => {
            openButton.current?.focus()
            processFile(new File([sample], "example.vcf"))
          },
        }}
      />
      {status && (
        <div className="flex items-center justify-between gap-2">
          {busy ? (
            <p role="status">{m[status]}</p>
          ) : (
            <p role="alert" className="text-destructive">
              {m[status]}
            </p>
          )}
          {!list && clear}
        </div>
      )}
      {list && (
        <section className="grid grid-cols-1 gap-3 rounded-xl border bg-card p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">{m.birthdays}</h2>

            <p role="status" className="text-sm font-medium">
              {m.selected}{" "}
              <bdi>
                {selected.size} / {list.birthdays.length}
              </bdi>
            </p>
            <Button
              className={button}
              variant="outline"
              disabled={busy}
              onClick={() =>
                setSelected(new Set(all ? [] : list.birthdays.keys()))
              }
            >
              {all ? m.none : m.all}
            </Button>
          </div>
          {list.birthdays.length > batch && (
            <select
              value={offset}
              aria-label={m.birthdays}
              onChange={(e) => setOffset(Number(e.target.value))}
              className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
            >
              {Array.from(
                { length: Math.ceil(list.birthdays.length / batch) },
                (_, i) => {
                  const start = i * batch
                  const end = Math.min(start + batch, list.birthdays.length)
                  return (
                    <option key={start} value={start}>
                      {start + 1}–{end} ·{" "}
                      {date.formatRange(
                        asDate(list.birthdays[start]!.day),
                        asDate(list.birthdays[end - 1]!.day)
                      )}
                    </option>
                  )
                }
              )}
            </select>
          )}
          <div
            key={offset}
            className="max-h-96 divide-y overflow-y-auto rounded-lg border"
          >
            {list.birthdays
              .slice(offset, offset + batch)
              .map(({ name, day }, index) => {
                const i = offset + index
                return (
                  <label
                    key={i}
                    className="flex min-h-12 cursor-pointer items-center gap-3 px-3 py-2 text-sm hover:bg-muted/60"
                  >
                    <input
                      type="checkbox"
                      className="size-4 shrink-0 accent-primary"
                      checked={selected.has(i)}
                      disabled={busy}
                      onChange={() => {
                        const next = new Set(selected)
                        if (next.has(i)) next.delete(i)
                        else next.add(i)
                        setSelected(next)
                      }}
                    />
                    <bdi className="flex-1 font-medium">{name}</bdi>
                    <span className="max-w-1/2 text-end text-muted-foreground">
                      {date.format(asDate(day))}
                    </span>
                  </label>
                )
              })}
          </div>
          {list.skipped > 0 && (
            <p className="text-sm text-muted-foreground">
              {m.skipped} · {list.skipped}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3">
            <p className="flex-1 basis-64 text-sm text-muted-foreground">
              {m.note}
            </p>
            {clear}
            <Button
              className={button}
              disabled={busy || !selected.size}
              onClick={() =>
                processFile({
                  selected: list.birthdays.filter((_, i) => selected.has(i)),
                  title: m.event,
                })
              }
            >
              {m.download}
            </Button>
          </div>
        </section>
      )}
    </div>
  )
}
