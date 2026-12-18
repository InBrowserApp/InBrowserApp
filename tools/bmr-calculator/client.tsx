import { useEffect, useId, useRef, useState } from "react"
import { blank, example } from "@workspace/body-measurements"
import { BodyMeasurementFields } from "@workspace/ui/components/tool/body-measurement-fields"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { activities, calculate, type Sex } from "./core/bmr"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function BmrCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [input, set] = useState(blank)
  const [years, setYears] = useState("")
  const [sex, setSex] = useState<Sex>("")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const { data, ageError, result } = calculate(input, years, sex, lang)
  const empty =
    !years && !sex && !input.height && !input.inches && !input.weight
  const rows = activities.map(([name, factor], i) => ({
    name: m[name],
    multiplier: "× " + factor.toLocaleString(lang),
    value: result?.totals[i],
  }))
  const copy = result
    ? [
        m.result + " · " + result.resting + " " + m.unit,
        m.total + " · " + m.unit,
        ...rows.map(
          (row) => row.name + " (" + row.multiplier + ") · " + row.value
        ),
        m.note,
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.input}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-9 max-w-full whitespace-normal"
            onClick={() => {
              set(empty ? example : blank)
              setYears(empty ? "30" : "")
              setSex(empty ? "female" : "")
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <fieldset className="grid grid-cols-2 gap-2 text-sm font-medium">
          <legend className="mb-2">{m.sex}</legend>
          {(["female", "male"] as const).map((key) => (
            <label
              key={key}
              className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 has-checked:border-primary has-checked:bg-muted"
            >
              <input
                type="radio"
                ref={key === "female" ? first : undefined}
                className="size-4 shrink-0 accent-primary"
                name={id}
                value={key}
                checked={sex === key}
                onChange={() => setSex(key)}
              />
              {m[key]}
            </label>
          ))}
        </fieldset>
        <label className="grid gap-2 text-sm font-medium">
          {m.age}
          <Input
            className="h-11 font-mono md:text-base"
            autoComplete="off"
            inputMode="numeric"
            dir="ltr"
            value={years}
            aria-invalid={ageError}
            aria-describedby={ageError ? id : undefined}
            onChange={(e) => setYears(e.currentTarget.value)}
          />
        </label>
        {ageError && (
          <p className="-mt-2 text-sm text-destructive" role="alert" id={id}>
            {m.ageError}
          </p>
        )}
        <BodyMeasurementFields
          input={input}
          set={set}
          measurements={data}
          messages={m}
        />
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.result}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <div
          aria-live="polite"
          aria-atomic="true"
          className="rounded-lg bg-muted p-4 text-center"
        >
          <span className="sr-only">{m.result} </span>
          {result || ageError || Object.keys(data.errors).length ? (
            <p className="text-3xl font-semibold tabular-nums">
              <bdi>{result?.resting ?? "—"}</bdi>{" "}
              <span className="text-base">{m.unit}</span>
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <h3 className="font-medium">
          {m.total}{" "}
          <span className="text-sm text-muted-foreground">({m.unit})</span>
        </h3>
        <dl className="divide-y text-sm">
          {rows.map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between gap-3 py-2.5"
            >
              <dt>
                {row.name}{" "}
                <bdi dir="ltr" className="inline-block text-muted-foreground">
                  {row.multiplier}
                </bdi>
              </dt>
              <dd className="shrink-0 font-mono text-base font-semibold">
                <bdi>{row.value ?? "—"}</bdi>
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
