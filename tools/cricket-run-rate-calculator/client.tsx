import { useEffect, useState, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { calculate, example, type Field } from "./rates"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const button = "min-h-10 h-auto whitespace-normal max-w-full"
export default function CricketRunRateCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, set] = useState(example)
  const { errors, result: r } = calculate(input, lang)
  const number = new Intl.NumberFormat(lang, { useGrouping: false }).format
  const rate = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format
  function field(key: Field) {
    const error = errors[key]
    const hint = error
      ? m[error]
      : key === "overs"
        ? m.notation
        : key === "target"
          ? m.hint
          : undefined
    return (
      <div className="grid min-w-0 gap-1.5">
        <label htmlFor={id + key} className="text-sm font-medium">
          {m[key]}
        </label>
        <div className="flex min-w-0 items-center gap-2">
          <Input
            id={id + key}
            autoComplete="off"
            dir="ltr"
            inputMode={key === "overs" ? "decimal" : "numeric"}
            className="h-11 min-w-0 md:text-base"
            value={input[key]}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => set({ ...input, [key]: e.target.value })}
            aria-invalid={!!error}
            aria-describedby={hint ? id + key + "help" : undefined}
          />
          {key === "limit" &&
            [20, 50].map((n) => (
              <Button
                key={n}
                className="h-11"
                variant="outline"
                onClick={() => set({ ...input, limit: String(n) })}
              >
                {n === 20 ? "T20" : "ODI"} · {number(n)}
              </Button>
            ))}
        </div>
        {hint && (
          <p
            id={id + key + "help"}
            role={error ? "alert" : undefined}
            className={
              error
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {hint}
          </p>
        )}
      </div>
    )
  }
  const rates: [string, string][] = []
  const details: [string, string][] = []
  if (r) {
    if (r.current !== undefined) rates.push([m.current, rate(r.current)])
    if (r.required !== undefined) rates.push([m.required, rate(r.required)])
    if (r.needed !== undefined) details.push([m.needed, number(r.needed)])
    details.push([m.left, number(r.left)], [m.bowled, number(r.bowled)])
    if (r.projection !== undefined)
      details.push([m.projection, number(r.projection)])
  }
  const copy = r
    ? [
        [m.runs, number(r.runs)],
        [m.overs, input.overs.trim()],
        [m.limit, number(r.limit)],
        ...(r.target ? [[m.target, number(r.target)]] : []),
        ...rates,
        ...details,
        ...(r.status ? [[m[r.status]]] : []),
      ]
        .map((row) => row.join(": "))
        .join("\n")
    : ""
  return (
    <div className="grid items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        {field("runs")}
        {field("overs")}
        {field("limit")}
        {field("target")}
        <div className="flex flex-wrap gap-2">
          <Button
            className={button}
            variant="outline"
            onClick={() => set(example)}
          >
            {m.example}
          </Button>
          <Button
            className={button}
            variant="ghost"
            onClick={() =>
              set({
                runs: "",
                overs: "",
                limit: errors.limit ? example.limit : input.limit,
                target: "",
              })
            }
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30 tabular-nums"}>
        <div role="status" className="grid gap-4">
          <h2 className="font-semibold">{m.perOver}</h2>
          {r ? (
            <>
              {r.status && (
                <p className="text-lg font-semibold">{m[r.status]}</p>
              )}
              {rates.length > 0 && (
                <dl className="flex flex-wrap gap-4">
                  {rates.map(([label, value]) => (
                    <div
                      key={label}
                      className="flex grow basis-32 flex-col justify-between gap-1"
                    >
                      <dt className="text-sm text-muted-foreground">{label}</dt>
                      <dd className="text-3xl font-semibold">
                        <bdi dir="ltr">{value}</bdi>
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              {r.bowled === 0 && (
                <p className="text-sm text-muted-foreground">{m.pending}</p>
              )}
              <dl className="grid gap-3 border-t pt-4">
                {details.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
                  >
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="text-lg font-medium">
                      <bdi dir="ltr">{value}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          )}
        </div>
        {r && (
          <ToolCopyButton
            key={copy}
            className={button + " justify-self-start"}
            variant="default"
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </section>
    </div>
  )
}
