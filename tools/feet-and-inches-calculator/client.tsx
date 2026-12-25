import { useEffect, useState, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ArrowLeftRight } from "@workspace/ui/icons"
import { calculate, readLength, type Length } from "./length"
import type english from "./messages/en.json"
export type Messages = typeof english

const example = {
  first: { feet: "5", inches: "8 3/4" },
  second: { feet: "2", inches: "5 1/2" },
}
const blank = { feet: "", inches: "" }
const action = "h-auto min-h-10 whitespace-normal"

export default function FeetAndInchesCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [data, setData] = useState(example)
  const [subtract, setSubtract] = useState(false)
  const first = readLength(data.first, lang)
  const second = readLength(data.second, lang)
  const result =
    first.value && second.value
      ? calculate(first.value, second.value, subtract, lang)
      : null

  function row(
    key: keyof typeof data,
    errors: Partial<Record<keyof Length, keyof Messages>>
  ) {
    return (
      <fieldset className="min-w-0">
        <legend className="mb-2 font-medium">{m[key]}</legend>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1">
          {(["feet", "inches"] as const).map((unit) => {
            const inputId = id + key + unit
            const error = errors[unit]
            return (
              <div
                key={unit}
                className="row-span-3 grid min-w-0 grid-rows-subgrid"
              >
                <Label htmlFor={inputId} className="block leading-snug">
                  {m[unit]}{" "}
                  <bdi dir="ltr">({unit === "feet" ? "ft" : "in"})</bdi>
                </Label>
                <Input
                  id={inputId}
                  className="h-11 md:text-base"
                  autoComplete="off"
                  dir="ltr"
                  inputMode={unit === "feet" ? "numeric" : "text"}
                  aria-invalid={!!error}
                  aria-describedby={error ? inputId + "error" : id + "hint"}
                  value={data[key][unit]}
                  onChange={(e) =>
                    setData({
                      ...data,
                      [key]: {
                        ...data[key],
                        [unit]: e.target.value.replace(
                          /\p{Bidi_Control}/gu,
                          ""
                        ),
                      },
                    })
                  }
                />
                {error && (
                  <p
                    id={inputId + "error"}
                    role="alert"
                    className="text-sm text-destructive"
                  >
                    {m[error]}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </fieldset>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        <div className="grid grid-cols-2 gap-2">
          {(["add", "subtract"] as const).map((op) => {
            const selected = subtract === (op === "subtract")
            return (
              <Button
                key={op}
                variant={selected ? "default" : "outline"}
                className={action + " min-w-0 px-1"}
                aria-pressed={selected}
                onClick={() => setSubtract(op === "subtract")}
              >
                <span className="hidden min-[380px]:inline" aria-hidden>
                  {op === "add" ? "+" : "−"}
                </span>
                {m[op]}
              </Button>
            )
          })}
        </div>
        {row("first", first.errors)}
        {row("second", second.errors)}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => setData({ first: data.second, second: data.first })}
          >
            <ArrowLeftRight className="rotate-90" aria-hidden />
            {m.swap}
          </Button>
          <Button
            className={action}
            variant="outline"
            onClick={() => {
              setData(example)
              setSubtract(false)
            }}
          >
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            onClick={() => setData({ first: blank, second: blank })}
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <div className="grid min-w-0 gap-5 rounded-xl border bg-muted/30 p-5">
        <div className="grid min-w-0 gap-4 tabular-nums" aria-live="polite">
          <h2 className="font-medium">{subtract ? m.difference : m.sum}</h2>
          {result ? (
            <>
              <strong className="text-2xl sm:text-3xl" dir="ltr">
                {result.primary}
              </strong>
              <dl className="grid gap-4">
                {(["total", "decimal", "metric"] as const).map((k) => (
                  <div key={k} className="grid gap-1 border-t pt-3">
                    <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                    <dd dir="ltr" className="text-xl font-medium">
                      {result[k]}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {Object.keys(first.errors).length ||
              Object.keys(second.errors).length
                ? "—"
                : m.empty}
            </p>
          )}
        </div>
        {result && (
          <ToolCopyButton
            key={result.primary}
            className={action + " max-w-full justify-self-start"}
            disabled={!ready}
            variant="default"
            value={result.primary}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </div>
    </div>
  )
}
