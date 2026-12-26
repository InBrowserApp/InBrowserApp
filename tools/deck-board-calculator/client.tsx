import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ArrowLeftRight, RotateCcw } from "@workspace/ui/icons"
import { calculate, example, dimensions, units } from "./core/estimate"
import type english from "./messages/en.json"

export type Messages = typeof english
const card =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const fieldStyle = "h-11 tabular-nums md:text-base"
const alert = "text-sm text-red-700 dark:text-red-400"
const clean = (text: string) => text.replace(/\p{Bidi_Control}/gu, "")
const metrics = [
  "order",
  "cost",
  "rows",
  "run",
  "edge",
  "total",
  "minimum",
  "pieces",
  "base",
  "spares",
] as const

function Comparison({
  plans,
  m,
  ready,
}: {
  plans: NonNullable<ReturnType<typeof calculate>["plans"]>
  m: Messages
  ready: boolean
}) {
  const headings = [m.along, m.across]
  const visible = metrics.filter((key) => plans[0][key] !== undefined)
  const copy = [
    [m.comparison, ...headings],
    ...visible.map((key) => [
      m[key],
      ...plans.map((plan) => [plan[key]].flat().join(" / ")),
    ]),
  ]
    .map((row) => row.join("\t"))
    .join("\n")
  return (
    <>
      <table className="w-full table-fixed text-sm tabular-nums max-[450px]:block max-[450px]:[&_tr]:grid max-[450px]:[&_tr]:grid-cols-2 max-[450px]:[&>*]:block">
        <caption className="pb-4 text-start text-base font-medium">
          {m.comparison}
        </caption>
        <thead>
          <tr>
            <td className="w-[36%] max-[450px]:hidden"></td>
            {plans.map((plan, i) => (
              <th
                key={i}
                scope="col"
                className="px-1 pb-3 align-top font-medium"
              >
                {plan.strips ? (
                  <svg
                    viewBox="0 0 100 72"
                    aria-hidden="true"
                    className="mx-auto mb-2 w-24 max-w-full stroke-card stroke-[0.45]"
                  >
                    {plan.strips.map(({ offset, width, outer }, j) => (
                      <rect
                        key={j}
                        x={i ? offset * 100 : 0}
                        y={i ? 0 : offset * 72}
                        width={i ? width * 100 : 100}
                        height={i ? 72 : width * 72}
                        className={
                          outer
                            ? "fill-amber-700 dark:fill-amber-400"
                            : "fill-slate-500 dark:fill-slate-400"
                        }
                      />
                    ))}
                  </svg>
                ) : (
                  <ArrowLeftRight
                    aria-hidden="true"
                    className={i ? "mx-auto mb-2 rotate-90" : "mx-auto mb-2"}
                  />
                )}
                {headings[i]}
                {plan.joints && (
                  <span className="mt-1 block text-xs text-amber-800 dark:text-amber-300">
                    {m.joints}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody aria-live="polite">
          {visible.map((key) => (
            <tr
              className="border-t first:bg-muted/70 max-[450px]:pb-1.5"
              key={key}
            >
              <th
                scope="row"
                className="px-1 py-2.5 text-start font-medium max-[450px]:col-span-2 max-[450px]:py-1 max-[450px]:text-center"
              >
                {m[key]}
              </th>
              {plans.map((plan, i) => (
                <td
                  className={
                    key === "order"
                      ? "px-1 text-center text-xl font-semibold"
                      : "px-1 text-center"
                  }
                  key={i}
                >
                  {[plan[key]].flat().map((line, j) => (
                    <bdi
                      dir="ltr"
                      className="block not-first:text-muted-foreground"
                      key={j}
                    >
                      {line}
                    </bdi>
                  ))}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-sm text-muted-foreground">{m.note}</p>
      <ToolCopyButton
        value={copy}
        key={copy}
        disabled={!ready}
        size="default"
        variant="default"
        className={action}
        copyLabel={m.copy}
        copiedLabel={m.copied}
        failedLabel={m.failed}
      />
    </>
  )
}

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
  const { value, wide, invalid, plans } = calculate(input, lang)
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
              <div className="grid min-w-0 grid-cols-2 gap-2">
                {units[key].map((unit) => {
                  const bad =
                    !!error &&
                    ((wide && key === "gap") || input[key].unit === unit)
                  return (
                    <div key={unit} className="relative min-w-0">
                      <Input
                        value={value(key, unit)}
                        dir="ltr"
                        aria-label={m[key] + " (" + unit + ")"}
                        inputMode="decimal"
                        autoComplete="off"
                        className={
                          fieldStyle + (unit === "mm" ? " pr-10" : " pr-7")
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
