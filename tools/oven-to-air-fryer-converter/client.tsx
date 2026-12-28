import { useEffect, useId, useRef, useState } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { estimate, limits, type Field, type Inputs } from "./estimate"
import type english from "./messages/en.json"
export type Messages = typeof english

const example: Inputs = {
  scale: "C",
  temperature: "200",
  start: "20",
  end: "25",
}
const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const hint = "text-sm text-muted-foreground"
const row = "grid min-w-0 grid-cols-2 gap-x-3 gap-y-1.5"

export default function OvenToAirFryerConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const { scale, temperature, start, end } = input
  const { errors, original, result } = estimate(input, lang)
  const clear = !!(temperature || start || end)
  const format = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 1,
    useGrouping: false,
  }).format
  function degrees(c: number, f: number) {
    return format(c) + " °C / " + format(f) + " °F"
  }
  function duration(a: number, b?: number) {
    const range = b && b !== a ? format(a) + "–" + format(b) : format(a)
    return m.minutes.replace("{n}", range)
  }
  const setting = result && degrees(result.C, result.F)
  const time = result && duration(result.start, result.end)
  const turn = result?.turn && m.after.replace("{time}", duration(result.turn))
  const summary =
    result && original
      ? [
          m.oven,
          degrees(original.C, original.F),
          duration(result.from, result.to),
          "",
          m.air,
          setting,
          time,
          turn && m.turn + " — " + turn,
          m.check,
        ]
          .filter((v) => v !== undefined)
          .join("\n")
      : ""

  const timeError = errors.start ?? errors.end
  function field(k: Field) {
    const temp = k === "C" || k === "F"
    const helpId = id + (temp ? "temperature" : "minutes")
    const value = temp
      ? k === scale
        ? temperature
        : original
          ? format(original[k])
          : ""
      : input[k]
    return (
      <div className="row-span-2 grid min-w-0 grid-rows-subgrid gap-1.5">
        <label className="self-end text-sm font-medium" htmlFor={id + k}>
          {temp ? (
            <>
              {m.temperature} <bdi dir="ltr">(°{k})</bdi>
            </>
          ) : (
            m[k]
          )}
        </label>
        <Input
          id={id + k}
          ref={k === "C" ? first : undefined}
          name={k}
          autoComplete="off"
          dir="ltr"
          inputMode={temp ? "decimal" : "numeric"}
          className="h-11 min-w-0 tabular-nums md:text-base"
          value={value}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => {
            const raw = e.target.value
            setInput(
              temp
                ? { ...input, scale: k, temperature: raw }
                : { ...input, [k]: raw }
            )
          }}
          aria-invalid={!!errors[k]}
          aria-describedby={errors[k] ? helpId : undefined}
        />
      </div>
    )
  }
  return (
    <div className="grid min-w-0 gap-4 wrap-anywhere lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.oven}</h2>
          <Button
            className={action}
            variant="ghost"
            onClick={() => {
              setInput(
                clear
                  ? { scale: "C", temperature: "", start: "", end: "" }
                  : example
              )
              first.current?.focus()
            }}
          >
            {clear ? <Eraser /> : <BookOpen />}
            {clear ? m.clear : m.example}
          </Button>
        </div>
        <p className={hint}>{m.hint}</p>
        <div className={row}>
          {field("C")}
          {field("F")}
          {errors[scale] && (
            <p
              id={id + "temperature"}
              className="col-span-2 text-sm text-destructive"
              role="alert"
            >
              {m.tempError
                .replace("{low}", format(limits[scale][0]) + " °" + scale)
                .replace("{high}", format(limits[scale][1]) + " °" + scale)}
            </p>
          )}
        </div>
        <div className={row}>
          {field("start")}
          {field("end")}
          {timeError && (
            <p
              id={id + "minutes"}
              className="col-span-2 text-sm text-destructive"
              role="alert"
            >
              {m[timeError]}
            </p>
          )}
        </div>
      </fieldset>
      {!errors[scale] && !timeError && (
        <section className={panel + " bg-muted/25"}>
          <div className={bar}>
            <h2 className="font-semibold">{m.air}</h2>
            {summary && (
              <ToolCopyButton
                disabled={!ready}
                key={summary}
                value={summary}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
                className={action}
              />
            )}
          </div>
          <div role="status" className="grid min-w-0 gap-3 tabular-nums">
            {result ? (
              <>
                <strong className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  <bdi dir="ltr">{setting}</bdi>
                </strong>
                <dl className="grid gap-3">
                  <div className={bar + " border-t pt-3"}>
                    <dt>{m.duration}</dt>
                    <dd className="text-xl font-semibold">{time}</dd>
                  </div>
                  {turn && (
                    <div className={bar}>
                      <dt>{m.turn}</dt>
                      <dd className="font-medium">{turn}</dd>
                    </div>
                  )}
                </dl>
              </>
            ) : (
              <p className={hint}>{m.empty}</p>
            )}
          </div>
          {result && <p className={hint}>{m.check}</p>}
        </section>
      )}
    </div>
  )
}
