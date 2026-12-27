import { useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { ToolOpenTextFile } from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Library, Result } from "./core/library"
import { example } from "./example"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const actions =
  "flex flex-wrap items-center gap-2 [&_button]:min-h-10 [&_button]:h-auto [&_button]:whitespace-normal [&_button]:max-w-full"
type Props = { messages: Messages; lang: string }

export default function GoodreadsReadingStats({ messages: m, lang }: Props) {
  const [result, setResult] = useState<Result | "loading">()
  const [name, setName] = useState("")
  const { run, cancel } = useWorkerTask<File, Result>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function open(file: File) {
    setName(file.name)
    setResult("loading")
    run(file, setResult, () => setResult("invalid"))
  }
  return (
    <div className="grid grid-cols-1 gap-4">
      <section className={panel}>
        <h2 className="font-medium">{m.library}</h2>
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
            onClick={() => open(new File([example], "goodreads-example.csv"))}
          >
            {m.example}
          </Button>
          {result && (
            <Button
              variant="ghost"
              onClick={() => {
                cancel()
                setResult(undefined)
                setName("")
              }}
            >
              {m.clear}
            </Button>
          )}
        </div>
        {name && <bdi className="text-sm text-muted-foreground">{name}</bdi>}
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
        <Report library={result} messages={m} lang={lang} />
      )}
    </div>
  )
}

function Report({ library, messages: m, lang }: Props & { library: Library }) {
  const [key, setKey] = useState("all")
  const stats = library.get(key)!
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
    .format
  const month = new Intl.DateTimeFormat(lang, {
    calendar: "gregory",
    month: "short",
    timeZone: "UTC",
  })
  const label = (value: string) =>
    value === "all" || value === "undated" ? m[value] : value
  const undated = key === "all" ? library.get("undated")?.books : undefined
  const trend: [string, number][] =
    key === "all"
      ? [...library]
          .filter(([k]) => k !== "all" && k !== "undated")
          .map(([year, summary]) => [year, summary.books])
      : key === "undated"
        ? []
        : stats.months.map((n, i) => [month.format(Date.UTC(2000, i)), n])
  const title = key === "all" ? m.years : m.months
  const metrics = [
    undated
      ? [m.books, number(stats.books), m.undated, number(undated)]
      : [m.books, number(stats.books)],
    [
      m.pages,
      stats.withPages ? number(stats.pages) : "—",
      m.withPages,
      number(stats.withPages),
    ],
    [
      m.rating,
      stats.rated ? number(stats.stars / stats.rated) + " / " + number(5) : "—",
      m.rated,
      number(stats.rated),
    ],
  ]
  const copy = () =>
    [
      label(key),
      ...metrics.flatMap(([name, value, detail, count]) => [
        name + ": " + value,
        ...(detail ? [detail + ": " + count] : []),
      ]),
      ...(trend.length ? [title] : []),
      ...trend.map(([period, n]) => period + ": " + number(n)),
      stats.authors.length ? m.authors : m.none,
      ...stats.authors.map(([author, n]) => author + ": " + number(n)),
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
              {[...library.keys()].map((k) => (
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
          className="grid gap-4 border-y py-4 sm:grid-cols-3"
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
        {key === "all" && (
          <p className="text-sm text-muted-foreground">{m.note}</p>
        )}
      </section>
      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
        {trend.length > 0 && (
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
        )}
        <section className={panel}>
          <h2 className="font-medium">{m.authors}</h2>
          {stats.authors.length ? (
            <dl className="grid gap-3 text-sm">
              {stats.authors.map(([author, n]) => (
                <div key={author} className="flex justify-between gap-3">
                  <dt>
                    <bdi>{author}</bdi>
                  </dt>
                  <dd className="font-medium tabular-nums">{number(n)}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-muted-foreground">{m.none}</p>
          )}
        </section>
      </div>
    </>
  )
}
