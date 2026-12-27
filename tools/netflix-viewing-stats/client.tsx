import { useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { ToolOpenTextFile } from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { History, Result, Request, Order } from "./core/history"
import { example } from "./example"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const actions =
  "flex flex-wrap items-center gap-2 [&_button]:min-h-10 [&_button]:h-auto [&_button]:whitespace-normal [&_button]:max-w-full"
type Props = { messages: Messages; lang: string }

export default function NetflixViewingStats({ messages: m, lang }: Props) {
  const [result, setResult] = useState<Result | "loading">()
  const [file, setFile] = useState<File>()
  const [order, setOrder] = useState<Order>()
  const { run, cancel } = useWorkerTask<Request, Result>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  const sample =
    typeof result === "object" && "sample" in result ? result.sample : undefined
  function open(file: File, order?: Order) {
    setFile(file)
    setOrder(order)
    setResult("loading")
    run({ file, order }, setResult, () => setResult("invalid"))
  }
  return (
    <div className="grid grid-cols-1 gap-4">
      <section className={panel}>
        <h2 className="font-medium">{m.history}</h2>
        {!(result instanceof Map) && (
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        )}
        <div className={actions}>
          <ToolOpenTextFile
            accept=".csv,text/csv"
            onFile={open}
            label={m.open}
          />
          <Button
            variant="outline"
            onClick={() => open(new File([example], "netflix-example.csv"))}
          >
            {m.example}
          </Button>
          {result && (
            <Button
              variant="ghost"
              onClick={() => {
                cancel()
                setResult(undefined)
                setFile(undefined)
                setOrder(undefined)
              }}
            >
              {m.clear}
            </Button>
          )}
        </div>
        {file && (
          <bdi className="text-sm text-muted-foreground">{file.name}</bdi>
        )}
        {file && (order || sample) && (
          <div className={actions}>
            <p className="text-sm font-medium">
              {m.order} {sample && <bdi dir="ltr">{sample}</bdi>}
            </p>
            {(["mdy", "dmy"] as const).map((value) => (
              <Button
                key={value}
                variant={order === value ? "default" : "outline"}
                aria-pressed={order === value}
                onClick={() => {
                  if (value !== order) open(file, value)
                }}
              >
                {m[value]}
              </Button>
            ))}
          </div>
        )}
        {typeof result === "string" &&
          (result === "loading" ? (
            <p role="status">{m.loading}</p>
          ) : (
            <p className="text-destructive" role="alert">
              {m[result]}
            </p>
          ))}
      </section>
      {result instanceof Map && (
        <Report history={result} messages={m} lang={lang} />
      )}
    </div>
  )
}

function Report({ history, messages: m, lang }: Props & { history: History }) {
  const [key, setKey] = useState("all")
  const stats = history.get(key)!
  const number = new Intl.NumberFormat(lang).format
  const day = new Intl.DateTimeFormat(lang, {
    calendar: "gregory",
    dateStyle: "medium",
    timeZone: "UTC",
  }).format
  const month = new Intl.DateTimeFormat(lang, {
    calendar: "gregory",
    month: "short",
    timeZone: "UTC",
  }).format
  const label = (k: string) => (k === "all" ? m.all : k)
  const trend: [string, number][] =
    key === "all"
      ? [...history].slice(1).map(([year, s]) => [year, s.entries])
      : stats.months.map((n, i) => [month(Date.UTC(2000, i)), n])
  const title = key === "all" ? m.years : m.months
  const metrics = ["entries", "titles", "days", "streak"] as const
  const copy = () =>
    [
      label(key),
      ...metrics.map((k) => m[k] + "\t" + number(stats[k])),
      title,
      ...trend.map(([period, n]) => period + "\t" + number(n)),
      m.busy,
      ...stats.busy.map(({ time, count }) => day(time) + "\t" + number(count)),
    ].join("\n")
  const max = Math.max(1, ...trend.map(([, n]) => n))
  return (
    <>
      <section className={panel}>
        <div className={actions + " justify-between"}>
          <label className="flex flex-wrap items-center gap-2 font-medium">
            {m.period}
            <select
              className="h-11 max-w-full min-w-0 rounded-lg border border-input bg-background px-2 font-normal dark:scheme-dark"
              value={key}
              onChange={(e) => setKey(e.target.value)}
            >
              {[...history.keys()].map((k) => (
                <option value={k} key={k}>
                  {label(k)}
                </option>
              ))}
            </select>
          </label>
          <ToolCopyButton
            key={key}
            value={copy}
            variant="default"
            size="default"
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <dl
          aria-live="polite"
          className="grid grid-cols-2 gap-4 border-y py-4 md:grid-cols-4"
        >
          {metrics.map((k) => (
            <div key={k} className="grid content-start gap-1">
              <dt className="text-sm text-muted-foreground">{m[k]}</dt>
              <dd className="text-2xl font-semibold tabular-nums">
                {number(stats[k])}
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
        <section className={panel}>
          <h2 className="font-medium">{title}</h2>
          <dl className="grid max-h-96 grid-cols-[minmax(3rem,max-content)_1fr_auto] gap-x-3 gap-y-2 overflow-y-auto text-sm">
            {trend.map(([period, n]) => (
              <div className="contents" key={period}>
                <dt className="max-w-28">{period}</dt>
                <dd className="col-span-2 grid grid-cols-subgrid items-center text-end tabular-nums">
                  <span className="h-2 rounded-full bg-muted">
                    <span
                      className="block h-full rounded-full bg-primary"
                      style={{ width: (n / max) * 100 + "%" }}
                    />
                  </span>
                  {number(n)}
                </dd>
              </div>
            ))}
          </dl>
        </section>
        <section className={panel} key={key}>
          <h2 className="font-medium">{m.busy}</h2>
          <div className="divide-y text-sm">
            {stats.busy.map(({ time, count, titles }) => (
              <details key={time}>
                <summary className="cursor-pointer py-3">
                  <span className="float-end font-semibold tabular-nums">
                    {number(count)}
                  </span>
                  {day(time)}
                </summary>
                <ul className="grid list-disc gap-1 ps-5 pb-3 text-muted-foreground">
                  {titles.map((item, i) => (
                    <li key={i}>
                      <bdi>{item}</bdi>
                    </li>
                  ))}
                  {count > titles.length && (
                    <li>
                      {m.more} · {number(count - titles.length)}
                    </li>
                  )}
                </ul>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
