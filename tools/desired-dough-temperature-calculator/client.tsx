import { useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  example,
  type Unit,
  type Mode,
  type Plan,
} from "./core/dough"
import type english from "./messages/en.json"
export type Messages = typeof english
const card = "grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const line = "flex flex-wrap items-center justify-between gap-2"
export default function DesiredDoughTemperatureCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [unit, setUnit] = useState<Unit>("C")
  const [mode, setMode] = useState<Mode>("mix")
  const [plan, setPlan] = useState<Plan>(example)
  const { inputs, result: r } = calculate(plan, mode, unit, lang)
  const mix = mode === "mix"
  const title = m[mix ? "water" : "friction"]
  const suffix = " °" + unit
  const isolate = (s: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + s + "\u2069" : s
  const equation = r
    ? r.formula + (r.approximate ? " ≈ " : " = ") + r.value + suffix
    : ""
  const copy = r
    ? [
        title + " — " + isolate(r.value + suffix + " (" + r.alternate + ")"),
        isolate(equation),
        ...inputs
          .filter((i) => i.text.trim())
          .map((i) => m[i.k] + " — " + isolate(i.text.trim() + suffix)),
        m[r.note],
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <section className={card}>
        <div className={line}>
          <h2 className="font-medium">{m.solve}</h2>
          <div
            role="group"
            aria-label={m.unit}
            className="flex gap-1 rounded-lg bg-muted p-1"
            dir="ltr"
          >
            {(["C", "F"] as const).map((u) => (
              <Button
                key={u}
                variant={unit === u ? "default" : "ghost"}
                className="size-11"
                aria-pressed={unit === u}
                onClick={() => setUnit(u)}
              >
                °{u}
              </Button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-1 rounded-lg bg-muted p-1">
          {(["mix", "calibrate"] as const).map((k) => (
            <Button
              key={k}
              variant={mode === k ? "default" : "ghost"}
              aria-pressed={mode === k}
              className={action + " grow basis-auto px-2"}
              onClick={() => setMode(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          {mix ? m.mixHint : m.calibrateHint}
        </p>
        <div className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-2">
          {inputs.map(({ k, text, invalid, min, max }, i) => (
            <div
              key={k}
              className={
                "row-span-3 grid min-w-0 grid-rows-subgrid " +
                (!i ? "col-span-full" : "")
              }
            >
              <label className="self-end text-sm font-medium" htmlFor={id + k}>
                {m[k]} <bdi dir="ltr">(°{unit})</bdi>
              </label>
              <Input
                id={id + k}
                dir="ltr"
                inputMode={k === "friction" ? "text" : "decimal"}
                autoComplete="off"
                ref={i === 0 ? first : undefined}
                className="h-11 tabular-nums md:text-base"
                value={text}
                onChange={(e) =>
                  setPlan({
                    ...plan,
                    [k]: {
                      text: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                      unit,
                    },
                  })
                }
                aria-invalid={invalid}
                aria-describedby={invalid ? id + k + "error" : undefined}
              />
              {invalid && (
                <p
                  role="alert"
                  id={id + k + "error"}
                  className="text-sm text-destructive"
                >
                  {m.invalid
                    .replace("{min}", isolate(min))
                    .replace("{max}", isolate(max))}
                </p>
              )}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => setPlan(example)}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            onClick={() => {
              setPlan({})
              first.current?.focus()
            }}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
      </section>
      <section className={card}>
        <div className={line}>
          <h2 className="font-medium">{title}</h2>
          <ToolCopyButton
            key={copy}
            className={action}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div className="grid gap-4 tabular-nums" role="status">
          <div className="flex flex-wrap items-baseline gap-3">
            <strong className="text-3xl">
              <bdi dir="ltr">{r ? r.value + suffix : "—"}</bdi>
            </strong>
            <bdi dir="ltr" className="text-lg text-muted-foreground">
              {r?.alternate}
            </bdi>
          </div>
          {r ? (
            <>
              <p className="border-t pt-4">
                <bdi dir="ltr">{equation}</bdi>
              </p>
              <p
                className={
                  "text-sm " +
                  (r.note === "hot" || r.note === "cold"
                    ? "text-destructive"
                    : "text-muted-foreground")
                }
              >
                {m[r.note]}
              </p>
            </>
          ) : (
            !inputs.some((i) => i.invalid) && (
              <p className="text-sm text-muted-foreground">{m.empty}</p>
            )
          )}
        </div>
        {r?.canApply && (
          <Button
            className={action}
            onClick={() => {
              setPlan({
                ...plan,
                friction: { text: r.value, unit, ticks: r.ticks },
              })
              setMode("mix")
              requestAnimationFrame(() => first.current?.focus())
            }}
          >
            {m.apply}
          </Button>
        )}
      </section>
    </div>
  )
}
