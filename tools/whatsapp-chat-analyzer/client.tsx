import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Eraser } from "@workspace/ui/icons"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import {
  preferredDateOrder,
  type DateOrder,
} from "@tool/whatsapp-chat-viewer/transcript"
import type { Request, Result } from "./core/chat"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-11 max-w-full whitespace-normal"
export default function WhatsAppChatAnalyzer({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [file, setFile] = useState<File>()
  const [order, setOrder] = useState<DateOrder>()
  const [result, setResult] = useState<Result>()
  const button = useRef<HTMLButtonElement>(null)
  const { run, cancel } = useWorkerTask<Request, Result>(
    () =>
      new Worker(new URL("./analyze.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  function open(file: File, choice?: DateOrder) {
    setFile(file)
    setOrder(choice)
    setResult(undefined)
    run(
      { file, order: choice ?? preferredDateOrder(lang) },
      (res) => {
        setOrder("order" in res ? res.order : undefined)
        setResult(res)
      },
      () => setResult({ error: "readError" })
    )
  }
  function sample() {
    button.current?.focus()
    open(
      new File(
        [
          `[04/05/2026, 09:30] Alex: 👋
[04/05/2026, 09:32] Sam: ☀️
[04/05/2026, 12:07] Alex: 🥪
[04/05/2026, 12:08] Sam: 👍
[04/05/2026, 18:10] Alex: ✨
[05/05/2026, 10:10] Sam: ☕`,
        ],
        "_chat.txt"
      )
    )
  }
  const data = result && "total" in result ? result : undefined
  const format = new Intl.NumberFormat(lang).format
  const day = new Intl.DateTimeFormat(lang, {
    calendar: "gregory",
    timeZone: "UTC",
    dateStyle: "medium",
  })
  const month = new Intl.DateTimeFormat(lang, {
    calendar: "gregory",
    timeZone: "UTC",
    month: "short",
    year: "numeric",
  })
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <FileDropPicker
        name={file?.name ?? ""}
        compactName
        labels={m}
        buttonRef={button}
        accept=".txt,.zip,text/plain,application/zip"
        formats="TXT · ZIP"
        onFile={open}
        example={{ label: m.example, onClick: sample }}
      />
      {file && (
        <section className="grid min-w-0 grid-cols-1 gap-3 rounded-xl border bg-card p-4 sm:p-5">
          {order && (
            <label className="grid min-w-0 grid-cols-1 gap-1 text-sm font-medium sm:max-w-xs">
              {m.dateOrder}
              <select
                className="h-11 w-full min-w-0 rounded-md border bg-background px-2 text-base font-normal"
                value={order}
                onChange={(e) => open(file, e.target.value as DateOrder)}
              >
                <option value="dayFirst">{m.dayFirst}</option>
                <option value="monthFirst">{m.monthFirst}</option>
              </select>
            </label>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3">
            {data ? (
              <h2 role="status" className="font-semibold">
                {m.total} <bdi>{format(data.total)}</bdi>
              </h2>
            ) : result && "error" in result ? (
              <p role="alert" className="text-destructive">
                {m[result.error]}
              </p>
            ) : (
              <p role="status">{m.busy}</p>
            )}
            <Button
              className={action}
              variant="ghost"
              onClick={() => {
                cancel()
                setFile(undefined)
                setOrder(undefined)
                setResult(undefined)
                button.current?.focus()
              }}
            >
              <Eraser />
              {m.clear}
            </Button>
          </div>
          {data && (
            <>
              <dl className="grid grid-cols-2 gap-3 [overflow-wrap:anywhere] md:grid-cols-4">
                {[
                  [m.senders, format(data.senders.length)],
                  [m.days, format(data.days)],
                  [
                    m.peak,
                    day.format(new Date(data.peak[0])) +
                      " · " +
                      format(data.peak[1]),
                  ],
                  [m.notices, format(data.notices)],
                ].map(([label, value]) => (
                  <div className="rounded-lg bg-muted p-3" key={label}>
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="mt-1 font-semibold tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-3">
                <Bars
                  title={m.bySender}
                  rows={data.senders}
                  m={m}
                  format={format}
                />
                <Bars
                  title={m.byMonth}
                  rows={data.months}
                  m={m}
                  format={format}
                  label={(k) => month.format(new Date(k + "-01"))}
                />
                <Bars
                  title={m.byHour}
                  rows={data.hours}
                  m={m}
                  format={format}
                  label={(k) => k + ":00"}
                />
              </div>
            </>
          )}
        </section>
      )}
    </div>
  )
}
function Bars({
  title,
  rows,
  m,
  format,
  label,
}: {
  title: string
  rows: [string, number][]
  m: Messages
  format: (n: number) => string
  label?: (k: string) => string
}) {
  const [limit, setLimit] = useState(10)
  const maximum = rows.reduce((n, row) => Math.max(n, row[1]), 1)
  return (
    <section className="min-w-0">
      <h3 className="mb-3 font-medium">{title}</h3>
      <dl className="grid gap-2 text-sm">
        {rows.slice(0, limit).map(([k, n]) => (
          <div key={k} className="relative flex justify-between gap-2 pb-2.5">
            <dt className="min-w-0 [overflow-wrap:anywhere]">
              <bdi>{label ? label(k) : k}</bdi>
            </dt>
            <dd className="tabular-nums">
              {format(n)}
              <span
                className="absolute inset-x-0 bottom-0 h-1.5 rounded bg-muted"
                aria-hidden="true"
              >
                <span
                  className="block h-full rounded bg-primary"
                  style={{ width: (n / maximum) * 100 + "%" }}
                />
              </span>
            </dd>
          </div>
        ))}
      </dl>
      {rows.length > 10 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {limit < rows.length && (
            <Button
              className={action}
              variant="ghost"
              aria-label={m.more + " · " + title}
              onClick={() => setLimit(limit + 20)}
            >
              {m.more}
            </Button>
          )}
          {limit > 10 && (
            <Button
              className={action}
              variant="ghost"
              aria-label={m.less + " · " + title}
              onClick={() => setLimit(10)}
            >
              {m.less}
            </Button>
          )}
        </div>
      )}
    </section>
  )
}
