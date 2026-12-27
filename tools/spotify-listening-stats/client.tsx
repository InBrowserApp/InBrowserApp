import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Headphones } from "@workspace/ui/icons"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Result, History } from "./core/history"
import { example } from "./example"
import type Messages from "./messages/en.json"

type Props = { lang: string; messages: typeof Messages }
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
export default function Client({ lang, messages: m }: Props) {
  const [result, setResult] = useState<Result | "loading">()
  const [name, setName] = useState("")
  const picker = useRef<HTMLButtonElement>(null)
  const { run, cancel } = useWorkerTask<File[], Result>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function open(files: File[]) {
    setName(
      files.length > 1
        ? files[0]!.name + " (+" + (files.length - 1).toLocaleString(lang) + ")"
        : files[0]!.name
    )
    setResult("loading")
    run(files, setResult, () => setResult("invalid"))
  }
  function clear() {
    cancel()
    setName("")
    setResult(undefined)
    picker.current?.focus()
  }
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 text-sm [overflow-wrap:anywhere]">
      <FileDropPicker
        compactName
        name={name}
        accept=".zip,.json"
        formats="ZIP · JSON"
        icon={Headphones}
        labels={m}
        buttonRef={picker}
        example={{
          label: m.example,
          onClick: () => open([new File([example], "example.json")]),
        }}
        onFiles={open}
      />
      {typeof result === "string" && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4">
          {result === "loading" ? (
            <p role="status">{m.loading}</p>
          ) : (
            <p role="alert" className="text-destructive">
              {m[result]}
            </p>
          )}
          <Button variant="ghost" className={action} onClick={clear}>
            {m.clear}
          </Button>
        </div>
      )}
      {result && typeof result !== "string" && (
        <Report data={result} lang={lang} messages={m} clear={clear} />
      )}
    </div>
  )
}
function Report({
  data,
  lang,
  messages: m,
  clear,
}: Props & { data: History; clear: () => void }) {
  const [period, setPeriod] = useState("all")
  const stats = data.periods.get(period)!
  const number = new Intl.NumberFormat(lang).format
  const minutes = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "minute",
    maximumFractionDigits: 2,
  }).format
  const seconds = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "second",
    maximumFractionDigits: 3,
  }).format
  const duration = (ms: number) =>
    ms > 0 && ms < 60000 ? seconds(ms / 1000) : minutes(ms / 60000)
  const month = new Intl.DateTimeFormat(lang, {
    calendar: "gregory",
    timeZone: "UTC",
    month: "short",
  })
  const label = period === "all" ? m.all : period
  const annual = period === "all" && data.periods.size > 2
  const trend: [string, number][] = annual
    ? [...data.periods]
        .slice(1)
        .reverse()
        .map(([year, r]) => [year, r.time])
    : stats.months.map((ms, i) => [month.format(Date.UTC(2000, i)), ms])
  const peak = Math.max(...trend.map(([, ms]) => ms))
  const metrics = [
    [m.time, duration(stats.time)],
    [m.plays, number(stats.plays)],
    [m.artists, number(stats.artists)],
    [m.tracks, number(stats.tracks)],
  ] as const
  const lists = [
    {
      heading: m.topArtists,
      items: stats.topArtists.map(([name, ms]) => ({ name, ms })),
    },
    {
      heading: m.topTracks,
      items: stats.topTracks.map((t) => ({
        name: t.title + " — " + t.artist,
        ms: t.time,
      })),
    },
  ]
  function copy() {
    return [
      label,
      ...metrics.map(([k, v]) => k + " · " + v),
      m.note,
      ...lists.flatMap(({ heading, items }) => [
        heading,
        ...items.map(
          ({ name, ms }, i) =>
            number(i + 1) + ". " + name + " · " + duration(ms)
        ),
      ]),
      annual ? m.years : m.months,
      ...trend.map(([name, time]) => name + " · " + duration(time)),
      ...(data.skipped ? [m.skipped + " · " + number(data.skipped)] : []),
    ].join("\n")
  }
  return (
    <>
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex max-w-full flex-wrap items-center gap-2 font-medium">
            {m.period}
            <select
              value={period}
              className="h-11 max-w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
              onChange={(e) => setPeriod(e.target.value)}
            >
              {[...data.periods.keys()].map((k) => (
                <option key={k} value={k}>
                  {k === "all" ? m.all : k}
                </option>
              ))}
            </select>
          </label>
          <div className="flex flex-wrap gap-2">
            <ToolCopyButton
              key={period}
              value={copy}
              className={action}
              variant="default"
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.copyFailed}
            />
            <Button variant="ghost" className={action} onClick={clear}>
              {m.clear}
            </Button>
          </div>
        </div>
        <dl
          aria-live="polite"
          className="grid grid-cols-2 gap-3 border-y py-4 sm:grid-cols-4"
        >
          {metrics.map(([name, value]) => (
            <div key={name} className="grid content-start gap-1">
              <dt className="text-muted-foreground">{name}</dt>
              <dd className="text-xl font-semibold tabular-nums sm:text-2xl">
                <bdi>{value}</bdi>
              </dd>
            </div>
          ))}
        </dl>
        <div className="grid gap-1 text-muted-foreground">
          <p>{m.note}</p>
          {data.skipped > 0 && (
            <p>
              {m.skipped} · {number(data.skipped)}
            </p>
          )}
        </div>
      </section>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {lists.map(({ heading, items }) => (
          <section key={heading} className={panel}>
            <h2 className="text-base font-semibold">{heading}</h2>
            <ol className="grid gap-3">
              {items.map(({ name, ms }, i) => (
                <li
                  key={i}
                  className="grid grid-cols-[auto_1fr_auto] gap-3 tabular-nums"
                >
                  <span aria-hidden="true" className="text-muted-foreground">
                    {number(i + 1)}
                  </span>
                  <bdi>{name}</bdi>
                  <bdi className="text-end font-medium">{duration(ms)}</bdi>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      <section className={panel}>
        <h2 className="text-base font-semibold">
          {annual ? m.years : m.months}
        </h2>
        <dl className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-2 tabular-nums">
          {trend.map(([name, time]) => (
            <div className="contents" key={name}>
              <dt>{name}</dt>
              <dd className="col-span-2 grid grid-cols-subgrid items-center text-end">
                <span className="h-2 rounded-full bg-muted">
                  <span
                    className="block h-full rounded-full bg-primary"
                    style={{ width: (time / peak) * 100 + "%" }}
                  />
                </span>
                <bdi>{duration(time)}</bdi>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}
