import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import { read, brew, keys, type Known } from "./core/brew"
import type english from "./messages/en.json"

export type Messages = typeof english
const initial = {
  known: "coffee" as Known,
  basis: "coffee" as Known,
  coffee: "20",
  water: "320",
  ratio: "16",
  pours: 3,
}

export default function CoffeeToWaterRatioCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [data, set] = useState(initial)
  const { known, basis, pours } = data
  const id = useId()
  const amount = read(data[basis], basis, lang)
  const ratio = read(data.ratio, "ratio", lang)
  const result = amount && ratio ? brew(basis, amount, ratio, pours) : null
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 2,
  })
  // Keep the original amount until an edit so switching twice cannot compound rounding.
  function switchTo(next: Known) {
    if (next === known) return
    const converted = result ? format.format(result[next] / 10) : data[next]
    if (!result || read(converted, next, lang) === null) {
      set({ ...data, known: next, basis: next, [next]: converted })
    } else {
      set({
        ...data,
        known: next,
        [next]: next === basis ? data[next] : converted,
      })
    }
  }
  const headers = [m.stage, m.add, m.total]
  const grams = (weight: number) => format.format(weight / 10) + " g"
  const rows = result?.stages.map(
    ({ add, total }, i) =>
      [
        i ? m.pour.replace("{n}", format.format(i)) : m.bloom,
        grams(add),
        grams(total),
      ] as const
  )
  const copy =
    result && rows
      ? [
          m.coffee + "  " + grams(result.coffee),
          m.water + "  " + grams(result.water),
          m.ratio + "  1:" + format.format(result.ratio / 100),
          "",
          headers.join("\t"),
          ...rows.map((row) => row.join("\t")),
        ].join("\n")
      : ""
  function field(key: Known | "ratio", value: number | null) {
    const error = m[`${key}Error`]
    return (
      <div className="grid min-w-0 gap-1.5">
        <label className="text-sm font-medium" htmlFor={id + key}>
          {m[key]}
        </label>
        <div className="flex items-center gap-2" dir="ltr">
          {key === "ratio" && (
            <span className="shrink-0 font-medium whitespace-nowrap">1 :</span>
          )}
          <Input
            id={id + key}
            className="h-11 flex-1 tabular-nums"
            inputMode="decimal"
            value={data[key]}
            aria-invalid={value === null}
            aria-describedby={
              key === "ratio" || value === null
                ? id + key + "hint"
                : id + "unit"
            }
            onChange={(e) =>
              set({ ...data, basis: known, [key]: e.currentTarget.value })
            }
          />
          {key !== "ratio" && <span id={id + "unit"}>g</span>}
        </div>
        <div id={id + key + "hint"} className="text-sm empty:hidden">
          {value === null ? (
            <p className="text-destructive" role="alert">
              {error}
            </p>
          ) : key === "ratio" ? (
            <p className="text-muted-foreground">{m.ratioHint}</p>
          ) : null}
        </div>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <fieldset className="grid min-w-0 grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          <legend className="sr-only">{m.known}</legend>
          {keys.map((k) => (
            <Button
              key={k}
              variant={known === k ? "outline" : "ghost"}
              className="h-auto min-h-10 min-w-0 px-2 whitespace-normal"
              aria-pressed={known === k}
              onClick={() => switchTo(k)}
            >
              {m[k]}
            </Button>
          ))}
        </fieldset>
        {field(known, amount)}
        {field("ratio", ratio)}
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {m.pours}
          <select
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
            value={pours}
            onChange={(e) =>
              set({ ...data, pours: Number(e.currentTarget.value) })
            }
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {format.format(n)}
              </option>
            ))}
          </select>
        </label>
        <Button
          className="h-auto min-h-10 whitespace-normal"
          variant="outline"
          onClick={() => set(initial)}
        >
          <RotateCcw />
          {m.reset}
        </Button>
      </div>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div
          role="status"
          className="grid grid-cols-2 gap-2 rounded-lg bg-muted p-3"
        >
          {keys.map((key) => (
            <div
              key={key}
              className="flex min-w-0 flex-col justify-between gap-1"
            >
              <div className="text-sm text-muted-foreground">{m[key]}</div>
              <div className="text-xl font-semibold tabular-nums sm:text-2xl">
                <bdi dir="ltr">{result ? grams(result[key]) : "—"}</bdi>
              </div>
            </div>
          ))}
        </div>
        {rows && (
          <>
            <div className="grid gap-1">
              <h2 className="font-medium">{m.plan}</h2>
              <p className="text-sm text-muted-foreground">{m.hint}</p>
            </div>
            <table className="w-full table-fixed text-start text-sm tabular-nums">
              <thead>
                <tr>
                  {headers.map((label, i) => (
                    <th
                      key={i}
                      scope="col"
                      className="pb-2 text-end align-bottom font-medium text-muted-foreground first:text-start"
                    >
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, add, total], i) => (
                  <tr key={i} className="border-t">
                    <th scope="row" className="py-2.5 text-start font-normal">
                      {label}
                    </th>
                    <td className="py-2.5 text-end">
                      <bdi dir="ltr">{add}</bdi>
                    </td>
                    <td className="py-2.5 text-end font-semibold">
                      <bdi dir="ltr">{total}</bdi>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-sm text-muted-foreground">{m.note}</p>
            <ToolCopyButton
              key={copy}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              className="h-auto min-h-11 whitespace-normal"
            />
          </>
        )}
      </div>
    </div>
  )
}
