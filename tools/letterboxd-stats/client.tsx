import { useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { ToolOpenTextFile } from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Diary, Result, Request, Order } from "./core/diary"
import { example } from "./example"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const actions =
  "flex flex-wrap items-center gap-2 [&_button]:min-h-10 [&_button]:h-auto [&_button]:whitespace-normal [&_button]:max-w-full"
type Props = { messages: Messages; lang: string }

export default function LetterboxdStats({ messages: m, lang }: Props) {
  const openButton = useRef<HTMLButtonElement>(null)
  const [result, setResult] = useState<Result | "loading">()
  const [request, setRequest] = useState<Request>()
  const { file, order } = request ?? {}
  const { run, cancel } = useWorkerTask<Request, Result>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  const prompt =
    typeof result === "object" && "sample" in result ? result : undefined
  function open(file: File, order?: Order) {
    const next = { file, order }
    setRequest(next)
    setResult("loading")
    run(next, setResult, () => setResult("invalid"))
  }
  return (
    <div className="grid grid-cols-1 gap-4">
      <section className={panel}>
        <h2 className="font-medium">{m.diary}</h2>
        {!(result instanceof Map) && (
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        )}
        <div className={actions}>
          <ToolOpenTextFile
            buttonRef={openButton}
            accept=".csv,text/csv"
            onFile={open}
            label={m.open}
          />
          <Button
            variant="outline"
            onClick={() => open(new File([example], "diary-example.csv"))}
          >
            {m.example}
          </Button>
          {result && (
            <Button
              variant="ghost"
              onClick={() => {
                cancel()
                openButton.current?.focus()
                setResult(undefined)
                setRequest(undefined)
              }}
            >
              {m.clear}
            </Button>
          )}
        </div>
        {file && (
          <bdi className="text-sm text-muted-foreground">{file.name}</bdi>
        )}
        {file && (order || prompt) && (
          <div className={actions}>
            <p className="flex min-w-0 flex-wrap gap-x-2 text-sm font-medium">
              {m.order}
              {prompt && <bdi dir="ltr">{prompt.sample}</bdi>}
              {prompt?.shortYear && (
                <bdi
                  dir="ltr"
                  className="whitespace-nowrap text-muted-foreground"
                >
                  00–99 → 2000–2099
                </bdi>
              )}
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
        <Report diary={result} messages={m} lang={lang} />
      )}
    </div>
  )
}

function Report({ diary, messages: m, lang }: Props & { diary: Diary }) {
  const [key, setKey] = useState("all")
  const stats = diary.get(key)!
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
    .format
  const month = new Intl.DateTimeFormat(lang, {
    calendar: "gregory",
    month: "short",
    timeZone: "UTC",
  })
  const label = (value: string) =>
    value === "all" || value === "undated" ? m[value] : value
  const undated = key === "all" ? diary.get("undated")?.views : undefined
  const trend: [string, number][] =
    key === "all"
      ? [...diary]
          .filter(([k]) => k !== "all" && k !== "undated")
          .map(([year, summary]) => [year, summary.views])
      : key === "undated"
        ? []
        : stats.months.map((n, i) => [month.format(Date.UTC(2000, i)), n])
  const title = key === "all" ? m.years : m.months
  const distribution: [string, number][] = stats.rated
    ? stats.ratings.map((n, i) => [number((i + 1) / 2) + " ★", n])
    : []
  // Arabic-Indic digits can reverse the operands even inside an LTR isolate.
  const mark = lang === "ar" ? "\u200e" : ""
  const separator = mark + " / " + mark
  const metrics = [
    undated
      ? [m.views, number(stats.views), m.undated, number(undated)]
      : [m.views, number(stats.views)],
    [m.days, stats.days ? number(stats.days) : "—"],
    [m.rewatches, number(stats.rewatches)],
    [
      m.rating,
      stats.rated
        ? number(stats.stars / stats.rated) + separator + number(5)
        : "—",
      m.rated,
      number(stats.rated),
    ],
  ] as const
  const ltr = (text: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  const copy = () =>
    [
      label(key),
      ...metrics.flatMap(([name, value, detail, count]) => [
        name + ": " + ltr(value),
        ...(detail ? [detail + ": " + count] : []),
      ]),
      ...(trend.length ? [title] : []),
      ...trend.map(([period, n]) => {
        const row = period + ": " + number(n)
        return key === "all" ? ltr(row) : row
      }),
      distribution.length ? m.stars : m.none,
      ...distribution.map(([stars, n]) => ltr(stars + ": " + mark + number(n))),
    ].join("\n")
  return (
    <>
      <section className={panel}>
        <div className={actions + " justify-between"}>
          <label className="flex max-w-full min-w-0 flex-wrap items-center gap-2 font-medium">
            {m.period}
            <select
              className="h-11 max-w-full min-w-0 rounded-lg border border-input bg-background px-2 font-normal dark:scheme-dark"
              value={key}
              onChange={(e) => setKey(e.target.value)}
            >
              {[...diary.keys()].map((k) => (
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
          {metrics.map(([name, value, detail, count]) => (
            <div className="grid content-start gap-1" key={name}>
              <dt className="text-sm text-muted-foreground">{name}</dt>
              <dd className="text-2xl font-semibold tabular-nums">
                <bdi dir="ltr">{value}</bdi>
              </dd>
              {detail && (
                <dd className="text-sm text-muted-foreground">
                  {detail} · {count}
                </dd>
              )}
            </div>
          ))}
        </dl>
        {(key === "all" || key === "undated") && (
          <p className="text-sm text-muted-foreground">
            {undated || key === "undated" ? m.dateHint : m.note}
          </p>
        )}
      </section>
      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
        {trend.length > 0 && (
          <Chart title={title} rows={trend} number={number} />
        )}
        {stats.rated ? (
          <Chart title={m.stars} rows={distribution} number={number} />
        ) : (
          <section className={panel}>
            <h2 className="font-medium">{m.stars}</h2>
            <p className="text-muted-foreground">{m.none}</p>
          </section>
        )}
      </div>
    </>
  )
}

function Chart({
  title,
  rows,
  number,
}: {
  title: string
  rows: [string, number][]
  number: (n: number) => string
}) {
  const max = Math.max(...rows.map(([, n]) => n))
  return (
    <section className={panel}>
      <h2 className="font-medium">{title}</h2>
      <dl className="grid max-h-96 grid-cols-[minmax(3rem,max-content)_1fr_auto] gap-x-3 gap-y-2 overflow-y-auto text-sm">
        {rows.map(([label, n], i) => (
          <div className="contents" key={i}>
            <dt className="max-w-28">
              <bdi>{label}</bdi>
            </dt>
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
  )
}
