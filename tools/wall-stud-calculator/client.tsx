import type { ReactNode } from "react"
import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import { example, estimate, type Unit, type Plan } from "./core/studs"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const blank: Plan = {
  spacing: "",
  extra: "",
  waste: "",
  price: "",
  walls: [{ id: 0, length: "" }],
}

export default function WallStudCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [unit, setUnit] = useState<Unit>(lang === "en" ? "ft" : "m")
  const [plans, setPlans] = useState(() => ({
    ft: example("ft", lang),
    m: example("m", lang),
  }))
  const plan = plans[unit],
    { walls } = plan
  const empty =
    [plan.spacing, plan.extra, plan.waste, plan.price].every(
      (v) => !v.trim()
    ) && walls.every((w) => !w.length.trim())
  const { errors, result } = estimate(plan, unit, lang)
  const num = new Intl.NumberFormat(lang, { maximumFractionDigits: 20 }).format
  function update(patch: Partial<Plan>) {
    setPlans({ ...plans, [unit]: { ...plan, ...patch } })
  }
  function focus(key: string) {
    requestAnimationFrame(() => document.getElementById(id + key)?.focus())
  }
  function field(
    key: string,
    label: string,
    value: string,
    change: (s: string) => void,
    suffix?: string,
    actionButton?: ReactNode
  ) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 flex-1 gap-2">
        <label className="text-sm font-medium" htmlFor={id + key}>
          {label} {suffix && <bdi dir="ltr">({suffix})</bdi>}
        </label>
        <div className="flex min-w-0 items-center gap-1">
          <Input
            id={id + key}
            dir="ltr"
            inputMode={key === "extra" ? "numeric" : "decimal"}
            autoComplete="off"
            className="h-11 tabular-nums md:text-base"
            value={value}
            onChange={(e) => change(e.target.value)}
            onFocus={(e) => e.currentTarget.select()}
            aria-invalid={!!error}
            aria-describedby={
              error
                ? id + key + "err"
                : key === "extra"
                  ? id + "hint"
                  : undefined
            }
          />
          {actionButton}
        </div>
        {error && (
          <p
            id={id + key + "err"}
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
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] lg:grid-cols-2 lg:items-start">
      <fieldset className={panel} disabled={!ready}>
        <div className={bar}>
          <h2 className="font-semibold">{m.walls}</h2>
          <div className="flex flex-wrap gap-2">
            <select
              dir="ltr"
              className="h-10 rounded-lg border border-input bg-background px-2"
              aria-label={m.unit}
              aria-describedby={id + "units"}
              value={unit}
              onChange={(e) => setUnit(e.target.value as Unit)}
            >
              <option value="m">m / mm</option>
              <option value="ft">ft / in</option>
            </select>
            <Button
              variant="ghost"
              size="sm"
              className={action}
              onClick={() => {
                update(empty ? example(unit, lang) : blank)
                focus("spacing")
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
        </div>
        <p className="text-sm text-muted-foreground" id={id + "units"}>
          {m.separate}
        </p>
        {field(
          "spacing",
          m.spacing,
          plan.spacing,
          (spacing) => update({ spacing }),
          unit === "m" ? "mm" : "in"
        )}
        {walls.map((wall, i) => (
          <div key={wall.id}>
            {field(
              "wall" + wall.id,
              m.length + " " + num(i + 1),
              wall.length,
              (length) =>
                update({
                  walls: walls.map((w) => (w === wall ? { ...w, length } : w)),
                }),
              unit,
              walls.length > 1 && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-11"
                  aria-label={m.remove + " " + num(i + 1)}
                  onClick={() => {
                    const next = walls.filter((w) => w !== wall)
                    update({ walls: next })
                    focus("wall" + next[Math.min(i, next.length - 1)]!.id)
                  }}
                >
                  <Trash2 />
                </Button>
              )
            )}
          </div>
        ))}
        <Button
          variant="outline"
          className={action}
          onClick={() => {
            const next = walls.at(-1)!.id + 1
            update({ walls: [...walls, { id: next, length: "" }] })
            focus("wall" + next)
          }}
        >
          <Plus />
          {m.add}
        </Button>
        <div className="grid gap-3 sm:grid-cols-3 sm:[&_label]:self-end sm:[&>div]:row-span-3 sm:[&>div]:grid-rows-subgrid">
          {field("extra", m.extra, plan.extra, (extra) => update({ extra }))}
          {field("waste", m.waste, plan.waste, (waste) => update({ waste }))}
          {field("price", m.price, plan.price, (price) => update({ price }))}
        </div>
        <p className="text-sm text-muted-foreground" id={id + "hint"}>
          {m.hint}
        </p>
      </fieldset>
      <section className={panel} aria-live="polite">
        <h2 className="font-semibold">{m.buy}</h2>
        {result ? (
          <>
            <bdi className="text-4xl font-semibold tabular-nums">
              {num(result.buy.toFixed() as `${number}`)}
            </bdi>
            <dl className="grid gap-3">
              {result.counts.map((count, i) => (
                <div className={bar} key={walls[i]!.id}>
                  <dt>
                    {m.wall} {num(i + 1)}
                  </dt>
                  <dd className="font-medium tabular-nums">
                    {num(count.toFixed() as `${number}`)}
                  </dd>
                </div>
              ))}
              {(["subtotal", "spares", "cost"] as const).map(
                (k) =>
                  result[k] && (
                    <div className={bar + " border-t pt-3"} key={k}>
                      <dt>{m[k]}</dt>
                      <dd className="font-semibold tabular-nums">
                        {num(result[k].toFixed() as `${number}`)}
                      </dd>
                    </div>
                  )
              )}
            </dl>
          </>
        ) : (
          <p>{Object.keys(errors).length ? "—" : m.missing}</p>
        )}
        <p className="rounded-lg bg-muted p-3 text-sm leading-relaxed">
          {m.note}
        </p>
      </section>
    </div>
  )
}
