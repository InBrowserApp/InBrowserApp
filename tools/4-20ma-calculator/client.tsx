/// <reference lib="es2023.intl" />
import { useId, useState } from "react"
import type { Decimal } from "decimal.js"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import { calculate, example, quantities, type Quantity } from "./core/loop"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 grid-cols-1 gap-4 rounded-xl border p-4 sm:p-5"
const control = "h-11 md:text-base"
export default function CurrentLoopCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState({
    ...example,
    entered: "current" as Quantity,
  })
  const [source, setSource] = useState<Quantity>("current")
  const { errors, result, table, outside } = calculate(
    input,
    input.entered,
    lang
  )
  const units = {
    current: "mA",
    value: input.unit.trim().replace(/\s+/g, " "),
    percent: "%",
  }
  const formatter = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 100,
  })
  const n = (d: Decimal) => formatter.format(d.toFixed() as `${number}`)
  // Only division by the configured span can produce a repeating decimal.
  function display(key: Quantity) {
    if (!result) return ""
    const d = result[key]
    return n(input.entered === "value" && key !== "value" ? d.toSD(12) : d)
  }
  const reading = input.entered === source ? input.reading : display(source)
  const outputs = quantities.filter((key) => key !== source)
  const rows = table?.map((row) => quantities.map((key) => n(row[key])))
  const label = (key: Quantity) =>
    [m[key], units[key]].filter(Boolean).join(" · ")
  const summary = rows
    ? [
        ...(result
          ? [
              ...quantities.map((key) => [label(key), display(key)].join("\t")),
              ...(outside ? [m.outside] : []),
              "",
            ]
          : []),
        m.table,
        quantities.map(label).join("\t"),
        ...rows.map((row) => row.join("\t")),
      ].join("\n")
    : ""
  function field(key: "start" | "end" | "unit" | "reading") {
    const error = key === "unit" ? undefined : errors[key]
    return (
      <div className="grid min-w-0 gap-1.5">
        <label htmlFor={id + key} className="text-sm font-medium">
          {key === "reading" ? m[source] : m[key]}
        </label>
        <div className="flex items-center gap-2">
          <Input
            id={id + key}
            dir={key === "unit" ? "auto" : "ltr"}
            autoComplete="off"
            className={control}
            value={key === "reading" ? reading : input[key]}
            maxLength={key === "unit" ? 16 : undefined}
            required={key !== "unit"}
            aria-invalid={!!error}
            aria-describedby={error ? id + key + "Error" : undefined}
            onChange={(e) => {
              // Keep the original measurement until the user edits a numeric field.
              const base =
                key === "unit" ? input : { ...input, reading, entered: source }
              setInput({ ...base, [key]: e.target.value })
            }}
          />
          {key === "reading" && units[source] && (
            <bdi className="max-w-1/3 shrink-0 text-sm text-muted-foreground">
              {units[source]}
            </bdi>
          )}
        </div>
        {error && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + key + "Error"}
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[2fr_3fr]">
      <div className={panel}>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {field("start")}
          {field("end")}
        </div>
        {field("unit")}
        <div className="grid gap-1.5 border-t pt-4">
          <label className="text-sm font-medium" htmlFor={id + "source"}>
            {m.source}
          </label>
          <select
            id={id + "source"}
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
            value={source}
            onChange={(e) => {
              const next = e.target.value as Quantity
              if (!result) setInput({ ...input, entered: next, reading: "" })
              setSource(next)
            }}
          >
            {quantities.map((key) => (
              <option key={key} value={key}>
                {m[key]}
              </option>
            ))}
          </select>
        </div>
        {field("reading")}
        <Button
          variant="outline"
          className="h-11 justify-self-start"
          onClick={() => {
            setInput({ ...example, entered: "current" })
            setSource("current")
          }}
        >
          <RotateCcw aria-hidden />
          {m.reset}
        </Button>
      </div>
      <div className={panel + " bg-muted/30 tabular-nums"}>
        <div role="status" className="grid gap-3">
          {result ? (
            <>
              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {outputs.map((key) => (
                  <div key={key}>
                    <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                    <dd className="text-2xl font-semibold">
                      <bdi dir="ltr">
                        {display(key)} <bdi>{units[key]}</bdi>
                      </bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              {outside && (
                <p className="rounded-lg border border-amber-500/60 p-3 text-sm">
                  {m.outside}
                </p>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {rows && (
          <table className="w-full table-fixed text-start text-sm">
            <caption className="border-t py-3 text-start font-semibold">
              {m.table}
            </caption>
            <thead>
              <tr>
                {quantities.map((key) => (
                  <th
                    key={key}
                    scope="col"
                    aria-label={label(key)}
                    className="pe-2 pb-2 text-start align-bottom font-medium text-muted-foreground"
                  >
                    {units[key] ? (
                      <>
                        <span className="sm:hidden">
                          <bdi>{units[key]}</bdi>
                        </span>
                        <span className="hidden sm:inline">
                          {m[key]} <bdi dir="ltr">({units[key]})</bdi>
                        </span>
                      </>
                    ) : (
                      m[key]
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]} className="border-t">
                  {row.map((value, i) => (
                    <td className="py-2 pe-2" key={i}>
                      <bdi dir="ltr">{value}</bdi>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <ToolCopyButton
          key={summary}
          value={summary}
          variant="default"
          size="default"
          className="h-auto min-h-11 max-w-full justify-self-start whitespace-normal"
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </div>
    </div>
  )
}
