/// <reference lib="es2023.intl" />
import { example } from "./example"
import { useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { report, type Stats, type Result } from "./core/stats"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
type Props = { messages: Messages; lang: string }

export default function AmazonOrders({ messages: m, lang }: Props) {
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
}: Props & { data: Exclude<Result, string>; children: React.ReactNode }) {
  const codes = [...data.currencies.keys()]
  const [currency, setCurrency] = useState(codes[0]!)
  const [year, setYear] = useState("")
  const months = data.currencies.get(currency)!
  const years = [...new Set(Array.from(months.keys(), (k) => k.slice(0, 4)))]
    .sort()
    .reverse()
  const { total, rows } = report(months, year)
  const number = new Intl.NumberFormat(lang).format
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  }).format
  const amount = (n: bigint) => money(`${n}e-4` as `${number}`) + " " + currency
  const labels = [m.total, m.orders, m.largest]
  const values = (s: Stats) => [
    amount(s.total),
    number(s.orders),
    amount(s.largest),
  ]
  const fields = values(total)
  const title = year ? m.months : m.years
  const monthName = new Intl.DateTimeFormat(lang, {
    month: "long",
    calendar: "gregory",
    timeZone: "UTC",
  }).format
  const period = (key: string) =>
    year ? monthName(new Date(key + "-01T00:00:00Z")) : key
  const notes = [m.note]
  if (data.canceled) notes.push(m.canceled + " · " + number(data.canceled))
  if (data.skipped) notes.push(m.skipped + " · " + number(data.skipped))
  const isolate = (s: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + s + "\u2069" : s
  function copy() {
    return [
      isolate(currency) + " · " + (year || m.allYears),
      ...labels.map((l, i) => l + " · " + isolate(fields[i]!)),
      ...notes,
      "",
      title,
      ...rows.map(([k, s]) =>
        [period(k), ...values(s).map(isolate)].join(" · ")
      ),
    ].join("\n")
  }
  return (
    <>
      <section className={panel}>
        <div className="grid min-w-0 grid-cols-2 items-end gap-3 text-sm font-medium">
          <label className="grid min-w-0 gap-1">
            {m.currency}
            <select
              dir="ltr"
              className={control}
              value={currency}
              onChange={(e) => {
                setCurrency(e.target.value)
                setYear("")
              }}
            >
              {codes.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="grid min-w-0 gap-1">
            {m.year}
            <select
              className={control}
              value={year}
              onChange={(e) => setYear(e.target.value)}
            >
              <option value="">{m.allYears}</option>
              {years.map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </label>
        </div>
        <dl
          aria-live="polite"
          className="grid gap-3 border-y py-4 sm:grid-cols-3"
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

        <div className="text-sm text-muted-foreground">
          {notes.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </div>

        <div className="flex flex-wrap justify-between gap-2">
          <ToolCopyButton
            key={currency + year}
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
      <section className={panel} key={currency + year}>
        <h2 className="font-medium">{title}</h2>
        <div
          role="region"
          aria-label={title}
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling in long reports.
          tabIndex={0}
          className="max-h-96 overflow-auto focus-visible:outline-2 focus-visible:outline-ring"
        >
          <table className="w-full text-end text-sm tabular-nums max-md:block">
            <thead className="sticky top-0 bg-card text-muted-foreground max-md:sr-only">
              <tr>
                <th className="pb-2 text-start font-normal" scope="col">
                  <span className="sr-only">{title}</span>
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
                    <bdi>{period(label)}</bdi>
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
    </>
  )
}
