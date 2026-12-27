import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ArrowLeftRight, Eraser, BookOpen } from "@workspace/ui/icons"
import { calculate, type Inputs } from "./core/time"
import type english from "./messages/en.json"
export type Messages = typeof english

const example = { minutes: "3", seconds: "00", package: "800", oven: "1000" }
const blank = { minutes: "", seconds: "", package: "", oven: "" }
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
export default function MicrowaveTimeConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState<Inputs>(example)
  const { errors, zero, result } = calculate(input, lang)
  const clear = Object.values(input).some(Boolean)
  const copy = result
    ? [
        m.result,
        `${result.original} @ ${result.from} W → ${result.time} @ ${result.to} W`,
        m.units,
        m.note,
      ].join("\n")
    : ""
  function field(key: keyof Inputs) {
    const watts = key === "package" || key === "oven"
    const error = errors[key]
    return (
      <div className="row-span-3 grid min-w-0 grid-rows-subgrid gap-y-1.5">
        <label className="self-end text-sm font-medium" htmlFor={id + key}>
          {m[key]} {watts && <bdi dir="ltr">(W)</bdi>}
        </label>
        <Input
          id={id + key}
          name={key}
          dir="ltr"
          required={watts}
          inputMode="numeric"
          autoComplete="off"
          className="h-11 min-w-0 tabular-nums md:text-base"
          value={input[key]}
          onChange={(e) => setInput({ ...input, [key]: e.target.value })}
          aria-invalid={!!error || (!watts && zero)}
          aria-describedby={
            error
              ? id + key + "-error"
              : !watts && zero
                ? id + "zero"
                : undefined
          }
        />
        {error && (
          <p
            id={id + key + "-error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <div className="grid min-w-0 gap-4 lg:grid-cols-2">
        <fieldset className={panel} disabled={!ready}>
          <div className={bar}>
            <h2 className="font-medium">{m.settings}</h2>
            <Button
              variant="outline"
              size="sm"
              className={action}
              onClick={() => {
                setInput(clear ? blank : example)
                document.getElementById(id + "minutes")?.focus()
              }}
            >
              {clear ? <Eraser /> : <BookOpen />}
              {clear ? m.clear : m.example}
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
            {field("minutes")}
            {field("seconds")}
          </div>
          {zero && (
            <p
              role="alert"
              id={id + "zero"}
              className="text-sm text-destructive"
            >
              {m.zero}
            </p>
          )}
          <div className="grid min-w-0 grid-cols-[1fr_auto_1fr] gap-x-2 gap-y-1.5">
            {field("package")}
            <Button
              className="col-start-2 row-start-2 size-11"
              variant="outline"
              aria-label={m.swap}
              title={m.swap}
              onClick={() =>
                setInput({ ...input, package: input.oven, oven: input.package })
              }
            >
              <ArrowLeftRight />
            </Button>
            {field("oven")}
          </div>
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        </fieldset>
        <section className={panel}>
          <div className={bar}>
            <h2 className="font-medium">{m.result}</h2>
            {result && (
              <ToolCopyButton
                key={copy}
                disabled={!ready}
                value={copy}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
                className={action}
              />
            )}
          </div>
          <div
            role="status"
            className="grid min-h-32 place-content-center gap-2 rounded-lg bg-muted/50 p-3 text-center"
          >
            {result ? (
              <>
                <strong
                  dir="ltr"
                  className="text-4xl font-semibold tabular-nums sm:text-5xl"
                >
                  {result.time}
                </strong>
                <span className="text-sm text-muted-foreground">
                  {m.units} · <bdi dir="ltr">{result.to} W</bdi>
                </span>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">{m.empty}</p>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{m.note}</p>
        </section>
      </div>
      {result && (
        <section className={panel}>
          <h2 className="font-medium">{m.chart}</h2>
          <dl className="grid grid-cols-2 gap-2 tabular-nums sm:grid-cols-4 lg:grid-cols-8">
            {result.chart.map(({ watts, time }) => (
              <div
                key={watts}
                className="flex flex-wrap items-baseline justify-between gap-1 rounded-lg border px-3 py-2 lg:flex-col"
              >
                <dt className="text-sm text-muted-foreground">
                  <span className="sr-only">{m.power} </span>
                  <bdi dir="ltr">{watts} W</bdi>
                </dt>
                <dd className="font-medium">
                  <span className="sr-only">{m.time} </span>
                  <bdi dir="ltr">{time}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </div>
  )
}
