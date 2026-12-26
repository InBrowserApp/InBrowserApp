import { useEffect, useId, useState } from "react"
import { Comparison } from "./comparison"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { RotateCcw } from "@workspace/ui/icons"
import { calculate, example, dimensions } from "./core/estimate"
import type english from "./messages/en.json"

export type Messages = typeof english
const card =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const fieldStyle = "h-11 tabular-nums md:text-base"
const alert = "text-sm text-red-700 dark:text-red-400"
const clean = (text: string) => text.replace(/\p{Bidi_Control}/gu, "")

export default function DeckBoardCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const { reading, wide, invalid, plans } = calculate(input, lang)
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[1fr_1.25fr]">
      <fieldset disabled={!ready} className={card + " @container"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.dimensions}</h2>
          <Button
            variant="ghost"
            size="sm"
            className={action}
            onClick={() => setInput(example)}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {dimensions.map((key) => {
          const { fields, approximate, exact } = reading(key)
          const error =
            key === "gap" && wide
              ? m.wide
              : invalid.includes(key)
                ? key === "gap"
                  ? m.nonnegative
                  : m.invalid
                : undefined
          return (
            <div
              key={key}
              role="group"
              aria-label={m[key]}
              className="grid min-w-0 gap-2"
            >
              <span className="text-sm font-medium">{m[key]}</span>
              <div className="relative grid min-w-0 grid-cols-2 gap-5">
                {approximate && (
                  <span className="absolute inset-y-0 left-1/2 flex -translate-x-1/2 items-center text-muted-foreground">
                    ≈
                  </span>
                )}
                {fields.map(({ unit, text }) => {
                  const bad =
                    !!error &&
                    ((wide && key === "gap") || input[key].unit === unit)
                  return (
                    <div key={unit} className="relative min-w-0">
                      <Input
                        value={text}
                        dir="ltr"
                        aria-label={m[key] + " (" + unit + ")"}
                        inputMode="decimal"
                        autoComplete="off"
                        className={
                          fieldStyle +
                          (unit === "mm" ? " pr-9 pl-2" : " pr-6 pl-2")
                        }
                        aria-invalid={bad}
                        aria-describedby={id + (bad ? key : "hint")}
                        onFocus={(e) => e.currentTarget.select()}
                        onChange={(e) =>
                          setInput({
                            ...input,
                            [key]: { unit, text: clean(e.target.value) },
                          })
                        }
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-sm text-muted-foreground"
                      >
                        {unit}
                      </span>
                    </div>
                  )
                })}
              </div>
              {exact && (
                <bdi dir="ltr" className="text-sm tabular-nums">
                  {input[key].text} {input[key].unit} = {exact}
                </bdi>
              )}
              {error && (
                <p id={id + key} role="alert" className={alert}>
                  {error}
                </p>
              )}
            </div>
          )
        })}
        <div className="grid gap-3 @min-[21rem]:grid-cols-2">
          {(["extra", "price"] as const).map((key) => {
            const bad = invalid.includes(key)
            return (
              <div
                key={key}
                className="grid min-w-0 grid-rows-[1fr_auto] gap-2"
              >
                <Label htmlFor={id + key} className="items-end leading-snug">
                  {m[key]}
                </Label>
                <Input
                  id={id + key}
                  dir="ltr"
                  value={input[key]}
                  className={fieldStyle}
                  inputMode="decimal"
                  autoComplete="off"
                  aria-invalid={bad}
                  aria-describedby={bad ? id + key + "err" : undefined}
                  onChange={(e) =>
                    setInput({ ...input, [key]: clean(e.target.value) })
                  }
                />
                {bad && (
                  <p id={id + key + "err"} role="alert" className={alert}>
                    {m.nonnegative}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </fieldset>
      <section className={card}>
        {plans ? (
          <Comparison plans={plans} m={m} ready={ready} />
        ) : (
          <p role="status" className="text-sm text-muted-foreground">
            {m.empty}
          </p>
        )}
      </section>
    </div>
  )
}
