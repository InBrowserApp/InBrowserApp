import { example } from "./example"
import { useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { report, type History, type Stats, type Result } from "./core/stats"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
type Props = { messages: Messages; lang: string }

export default function StravaStats({ messages: m, lang }: Props) {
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
        formats="CSV · UTF-8 · 32 MiB"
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

const control =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
function Report({
  data,
  children,
  lang,
  messages: m,
}: Props & { data: History; children: React.ReactNode }) {
  const [year, setYear] = useState("")
  const [sport, setSport] = useState("")
  const [imperial, setImperial] = useState(false)
  const { total, byYear, bySport } = report(data, year, sport)
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
    .format
  function values(s: Stats) {
    const seconds = Math.round(s.movingMs / 1000)
    const duration = [
      Math.floor(seconds / 3600),
      Math.floor(seconds / 60) % 60,
      seconds % 60,
    ]
      .map((n) => String(n).padStart(2, "0"))
      .join(":")
    function measured(value: string, count: number) {
      if (!count) return "—"
      return count === s.count
        ? value
        : value + " (" + number(count) + "/" + number(s.count) + ")"
    }
    return [
      number(s.count),
      measured(
        number(s.distanceMm / (imperial ? 1_609_344 : 1_000_000)) +
          (imperial ? " mi" : " km"),
        s.withDistance
      ),
      measured(duration, s.withTime),
      measured(
        number(s.gainMm / (imperial ? 304.8 : 1000)) +
          (imperial ? " ft" : " m"),
        s.withGain
      ),
    ]
  }
  const labels = [m.count, m.distance, m.moving, m.gain]
  const fields = values(total)
  const notes = [
    ...(data.skipped ? [m.skipped + " · " + number(data.skipped)] : []),
    ...([total.withDistance, total.withTime, total.withGain].some(
      (n) => n < total.count
    )
      ? [m.partial]
      : []),
  ]
  const lists: { title: string; label: string; rows: [string, Stats][] }[] = []
  if (!year && byYear.length > 1)
    lists.push({ title: m.years, label: m.year, rows: byYear })
  if (!sport && bySport.length > 1)
    lists.push({ title: m.sports, label: m.sport, rows: bySport })
  function copy() {
    return [
      [year || m.allYears, sport || m.allSports].join(" · "),
      ...labels.map((label, i) => label + " — " + fields[i]),
      ...notes,
      ...lists.flatMap(({ title, rows }) => [
        "",
        title,
        ...rows.map(([key, s]) => "• " + [key, ...values(s)].join(" · ")),
      ]),
    ].join("\n")
  }
  return (
    <>
      <section className={panel}>
        <div className="grid grid-cols-1 items-end gap-3 text-sm font-medium sm:grid-cols-3">
          <label className="grid gap-1">
            {m.year}
            <select
              className={control}
              value={year}
              onChange={(e) => {
                const y = e.target.value
                setYear(y)
                if (y && !data.years.get(y)!.has(sport)) setSport("")
              }}
            >
              <option value="">{m.allYears}</option>
              {[...data.years.keys()]
                .sort()
                .reverse()
                .map((y) => (
                  <option key={y}>{y}</option>
                ))}
            </select>
          </label>
          <label className="grid gap-1">
            {m.sport}
            <select
              className={control}
              value={sport}
              onChange={(e) => setSport(e.target.value)}
            >
              <option value="">{m.allSports}</option>
              {bySport.map(([s]) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1">
            {m.units}
            <select
              className={control}
              value={imperial ? "imperial" : "metric"}
              onChange={(e) => setImperial(e.target.value === "imperial")}
            >
              <option value="metric">{m.metric}</option>
              <option value="imperial">{m.imperial}</option>
            </select>
          </label>
        </div>
        <dl
          aria-live="polite"
          className="grid gap-3 border-y py-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {labels.map((label, i) => (
            <div
              key={label}
              className="flex flex-wrap items-baseline justify-between gap-x-2 sm:block"
            >
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="text-xl font-semibold tabular-nums">
                <bdi dir="ltr">{fields[i]}</bdi>
              </dd>
            </div>
          ))}
        </dl>
        {notes.length > 0 && (
          <div className="text-sm text-muted-foreground">
            {notes.map((n) => (
              <p key={n}>{n}</p>
            ))}
          </div>
        )}
        <div className="flex flex-wrap justify-between gap-2">
          <ToolCopyButton
            key={JSON.stringify([year, sport, imperial])}
            value={copy}
            size="default"
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 max-w-full whitespace-normal"
          />
          {children}
        </div>
      </section>
      {lists.map(({ title, label: column, rows }) => (
        <section className={panel} key={title}>
          <h2 className="font-medium">{title}</h2>
          <div className="max-h-96 overflow-auto">
            <table className="w-full text-end text-sm tabular-nums max-md:block">
              <thead className="sticky top-0 bg-card text-muted-foreground max-md:sr-only">
                <tr>
                  <th className="pb-2 text-start font-normal" scope="col">
                    {column}
                  </th>
                  {labels.map((l) => (
                    <th
                      scope="col"
                      key={l}
                      className="ps-3 pb-2 text-end font-normal"
                    >
                      {l}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y max-md:block">
                {rows.map(([label, s]) => (
                  <tr
                    key={label}
                    className="max-md:grid max-md:gap-1 max-md:py-3"
                  >
                    <th scope="row" className="py-1.5 text-start font-medium">
                      <bdi>{label}</bdi>
                    </th>
                    {values(s).map((value, i) => (
                      <td
                        key={i}
                        className="max-md:flex max-md:flex-wrap max-md:justify-between max-md:gap-x-2 md:ps-3"
                      >
                        <span
                          aria-hidden="true"
                          className="text-muted-foreground md:hidden"
                        >
                          {labels[i]}
                        </span>
                        <bdi dir="ltr">{value}</bdi>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </>
  )
}
