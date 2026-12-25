import { useState, useEffect, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate, sizes, type Setup, type Unit } from "./plates"
import type english from "./messages/en.json"
export type Messages = typeof english

const action = "h-auto min-h-10 whitespace-normal"
const colors = [
  "border-red-600",
  "border-blue-600",
  "border-yellow-500",
  "border-emerald-600",
  "border-slate-500",
  "border-violet-500",
  "border-orange-500",
]

export default function BarbellPlateCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [unit, setUnit] = useState<Unit>("kg")
  const format = (n: number) => n.toLocaleString(lang, { useGrouping: false })
  const weight = (n: number) => format(n) + " " + unit
  const defaults = {
    kg: { target: format(102.5), bar: "20", plates: sizes.kg },
    lb: { target: "225", bar: "45", plates: sizes.lb },
  }
  const [data, setData] = useState(defaults)
  const setup = data[unit]
  function update(patch: Partial<Setup>) {
    setData({ ...data, [unit]: { ...setup, ...patch } })
  }
  const { errors, plans } = calculate(setup, lang)
  const issue = errors.target ?? errors.bar
  const copy = plans
    .map((plan) =>
      [
        m[plan.label] + " " + weight(plan.total),
        m.bar + " " + setup.bar.trim() + " " + unit,
        plan.items.length
          ? m.side +
            " " +
            plan.items
              .map((item) => weight(item.weight) + " × " + item.count)
              .join(" + ")
          : m.only,
      ].join("\n")
    )
    .join("\n\n")

  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            className="flex gap-1 rounded-lg bg-muted p-1"
            dir="ltr"
            role="group"
            aria-label={m.unit}
          >
            {(["kg", "lb"] as const).map((u) => (
              <Button
                key={u}
                variant={u === unit ? "default" : "ghost"}
                className="min-h-10 min-w-12 sm:min-w-16"
                aria-pressed={unit === u}
                onClick={() => setUnit(u)}
              >
                {u}
              </Button>
            ))}
          </div>
          <Button
            className={action}
            variant="ghost"
            onClick={() => update(defaults[unit])}
          >
            {m.reset}
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
          {(["target", "bar"] as const).map((key) => {
            const error = errors[key]
            return (
              <div
                key={key}
                className="row-span-2 grid min-w-0 grid-rows-subgrid"
              >
                <Label
                  htmlFor={id + key}
                  className="block self-end leading-snug"
                >
                  {m[key]} <bdi dir="ltr">({unit})</bdi>
                </Label>
                <Input
                  id={id + key}
                  dir="ltr"
                  inputMode="decimal"
                  autoComplete="off"
                  className="h-11 md:text-base"
                  aria-invalid={!!error}
                  aria-describedby={error ? id + "error" : undefined}
                  value={setup[key]}
                  onChange={(e) =>
                    update({
                      [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                    })
                  }
                />
              </div>
            )
          })}
          {issue && (
            <p
              id={id + "error"}
              role="alert"
              className="col-span-2 text-sm text-destructive"
            >
              {m[issue]}
            </p>
          )}
        </div>
        <div className="grid gap-3 border-t pt-4">
          <h2 id={id + "sizes"} className="font-medium">
            {m.sizes} <bdi dir="ltr">({unit})</bdi>
          </h2>
          <div
            className="grid grid-cols-4 gap-2"
            role="group"
            aria-labelledby={id + "sizes"}
            dir="ltr"
          >
            {sizes[unit].map((size) => {
              const active = setup.plates.includes(size)
              return (
                <Button
                  key={size}
                  className="h-11 px-1 tabular-nums"
                  variant={active ? "default" : "outline"}
                  aria-pressed={active}
                  onClick={() =>
                    update({
                      plates: active
                        ? setup.plates.filter((n) => n !== size)
                        : [...setup.plates, size],
                    })
                  }
                >
                  {format(size)}
                </Button>
              )
            })}
          </div>
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        </div>
      </fieldset>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/30 p-4 sm:p-5">
        <div className="grid min-w-0 gap-4 tabular-nums" role="status">
          {!plans.length && (
            <p className="text-sm text-muted-foreground">
              {issue ? "—" : !setup.plates.length ? m.none : m.empty}
            </p>
          )}
          {plans.length > 1 && (
            <p className="text-sm text-muted-foreground">{m.nearby}</p>
          )}
          {plans.map((plan) => (
            <div
              className="grid min-w-0 gap-3 not-first:border-t not-first:pt-4"
              key={plan.label}
            >
              <h2 className="font-medium">{m[plan.label]}</h2>
              <strong className="text-3xl" dir="ltr">
                {weight(plan.total)}
              </strong>
              {plan.items.length ? (
                <>
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <span>{m.side}</span>
                    <bdi dir="ltr" className="font-medium">
                      {weight(plan.side)}
                    </bdi>
                  </div>
                  <ul dir="ltr" className="flex flex-wrap gap-3">
                    {plan.items.map((item) => (
                      <li
                        key={item.weight}
                        className="flex items-center gap-2 font-semibold"
                      >
                        <span
                          className={
                            "grid size-16 place-content-center rounded-full border-[5px] bg-card text-center text-sm shadow-sm " +
                            colors[sizes[unit].indexOf(item.weight)]
                          }
                        >
                          {format(item.weight)}
                          <span className="text-xs font-normal">{unit}</span>
                        </span>
                        <span>× {item.count}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p>{m.only}</p>
              )}
            </div>
          ))}
        </div>
        {copy && (
          <ToolCopyButton
            key={copy}
            variant="default"
            className={action + " max-w-full justify-self-start"}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </div>
    </div>
  )
}
