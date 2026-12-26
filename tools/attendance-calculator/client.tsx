import { useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate, fields } from "./core/attendance"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = { total: "25", attended: "18", target: "75", remaining: "" }

export default function AttendanceCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [values, setValues] = useState(example)
  const { result, errors } = calculate(values, lang)
  const { next, end } = result ?? {}
  const shortfall = end && end.minimum > end.remaining
  const target = result ? result.rate / 10000 : 1
  const number = new Intl.NumberFormat(lang).format
  function percent(ratio: number) {
    // Use only the extra digits needed to distinguish a near miss from
    // reaching the target, perfect attendance or zero attendance.
    const boundary = ratio < 0.00005 ? 0 : ratio < target ? target : 1
    const format = (value: number, digits = 2) =>
      value.toLocaleString(lang, {
        style: "percent",
        maximumFractionDigits: digits,
      })
    let text = format(ratio)
    if (ratio !== boundary) {
      const limit = format(boundary)
      for (let digits = 3; text === limit && digits <= 9; digits++)
        text = format(ratio, digits)
    }
    return text
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="grid min-w-0 grid-cols-2 content-start gap-x-3 gap-y-2 rounded-xl border bg-card p-4 sm:p-5 md:grid-cols-1 md:gap-4">
        {fields.map((field) => {
          const error = errors.has(field)
          return (
            <div
              className="row-span-3 grid min-w-0 grid-rows-subgrid gap-y-2 md:row-auto md:grid-rows-none"
              key={field}
            >
              <Label htmlFor={id + field} className="self-end leading-snug">
                {m[field]}
              </Label>
              <Input
                id={id + field}
                dir="ltr"
                autoComplete="off"
                required={field !== "remaining"}
                inputMode={field === "target" ? "decimal" : "numeric"}
                className="h-11 tabular-nums md:text-base"
                value={values[field]}
                onChange={(e) =>
                  setValues({ ...values, [field]: e.target.value })
                }
                aria-invalid={error}
                aria-describedby={error ? id + field + "-error" : undefined}
              />
              {error && (
                <p
                  role="alert"
                  id={id + field + "-error"}
                  className="text-sm text-destructive"
                >
                  {m[`${field}Error`]}
                </p>
              )}
            </div>
          )
        })}
        <Button
          type="button"
          variant="outline"
          className="col-span-full min-h-10 justify-self-start"
          onClick={() => setValues(example)}
        >
          {m.reset}
        </Button>
      </div>
      <div
        role="status"
        className="grid min-w-0 content-center gap-4 rounded-xl border bg-muted/40 p-4 tabular-nums sm:p-5"
      >
        <div className="grid gap-2">
          <span className="font-medium">{m.current}</span>
          <bdi className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {result ? percent(result.current) : "—"}
          </bdi>
        </div>
        {!result && !errors.size && (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
        {result && !shortfall && (
          <div className="grid gap-1 border-t pt-4">
            {next ? (
              <>
                <span>{m[next.label]}</span>
                <bdi className="text-2xl font-semibold">
                  {number(next.count)}
                </bdi>
              </>
            ) : (
              <p>{m.impossible}</p>
            )}
          </div>
        )}
        {end && (
          <div className="grid gap-1 border-t pt-4">
            {shortfall ? (
              <p>{m.shortfall}</p>
            ) : (
              end.remaining > 0 && (
                <>
                  <span>{m.minimum}</span>
                  <bdi dir="ltr" className="text-2xl font-semibold">
                    {number(end.minimum)} / {number(end.remaining)}
                  </bdi>
                </>
              )
            )}
            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-sm">
              <span>{m.best}</span>
              <bdi className="font-medium">{percent(end.best)}</bdi>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
