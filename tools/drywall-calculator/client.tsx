import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { estimate, type Field, type Plan } from "./core/estimate"
import type english from "./messages/en.json"

export type Messages = typeof english
const blank: Plan = {
  length: "",
  width: "",
  height: "",
  openings: "",
  area: "",
  sheetWidth: "",
  sheetLength: "",
  waste: "",
  price: "",
  ceiling: false,
}
const sizes = {
  m: [
    [1.2, 2.4],
    [1.2, 2.5],
    [1.2, 3],
  ],
  ft: [
    [4, 8],
    [4, 10],
    [4, 12],
  ],
} as const
const pair =
  "grid grid-cols-2 gap-x-3 gap-y-1.5 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
const group = "flex flex-wrap gap-1 rounded-lg bg-muted p-1"
const rows = [
  "count",
  "cost",
  "walls",
  "ceilingArea",
  "area",
  "target",
  "coverage",
  "purchased",
] as const

export default function DrywallCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [unit, setUnit] = useState<"m" | "ft">("m")
  const [room, setRoom] = useState(true)
  function sheet([width, length]: readonly [number, number]) {
    return {
      sheetWidth: width.toLocaleString(lang),
      sheetLength: length.toLocaleString(lang),
    }
  }
  function example(u: "m" | "ft"): Plan {
    const roomSize =
      u === "m"
        ? {
            length: "5",
            width: "4",
            height: (2.5).toLocaleString(lang),
            openings: "2",
          }
        : { length: "16", width: "12", height: "8", openings: "21" }
    return { ...blank, ...roomSize, waste: "10", ...sheet(sizes[u][0]) }
  }
  const [plans, setPlans] = useState(() => ({
    m: example("m"),
    ft: example("ft"),
  }))
  const plan = plans[unit]
  function update(change: Partial<Plan>) {
    setPlans({ ...plans, [unit]: { ...plan, ...change } })
  }
  const { errors, result } = estimate(plan, room, lang)
  const surface = unit + "²"
  const size =
    plan.sheetWidth.trim() + " × " + plan.sheetLength.trim() + " " + unit
  const details = rows.flatMap((key) => {
    const value = result?.[key]
    if (!value) return []
    return [
      {
        key,
        value:
          key === "count" || key === "cost" ? value : value + " " + surface,
      },
    ]
  })
  const copy = details
    .map(({ key, value }) => m[key] + ": " + value)
    .concat(
      m.sheet + ": " + size,
      m.waste + ": " + (plan.waste.trim() || "0") + "%"
    )
    .join("\n")
  function field(key: Field, suffix: string = unit) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label className="block leading-snug" htmlFor={id + key}>
          {m[key]}{" "}
          {suffix && (
            <bdi className="text-muted-foreground" dir="ltr">
              ({suffix})
            </bdi>
          )}
        </Label>
        <Input
          id={id + key}
          dir="ltr"
          className="h-11 md:text-base"
          inputMode="decimal"
          autoComplete="off"
          value={plan[key]}
          onChange={(e) => update({ [key]: e.target.value })}
          placeholder={
            key === "price"
              ? m.optional
              : key === "waste" || key === "openings"
                ? "0"
                : undefined
          }
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "-error" : undefined}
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
  const cleared = Object.values(plan).every((v) => !v)
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className="grid min-w-0 gap-3 rounded-xl border p-4 sm:p-5">
        <div className={bar}>
          <div className={group} role="group" aria-label={m.mode}>
            {(["room", "area"] as const).map((k) => (
              <Button
                className={action}
                key={k}
                variant={room === (k === "room") ? "default" : "ghost"}
                aria-pressed={room === (k === "room")}
                onClick={() => setRoom(k === "room")}
              >
                {m[k]}
              </Button>
            ))}
          </div>
          <div className={group} role="group" aria-label={m.units}>
            {(["m", "ft"] as const).map((u) => (
              <Button
                className={action}
                key={u}
                variant={unit === u ? "default" : "ghost"}
                aria-pressed={unit === u}
                onClick={() => setUnit(u)}
              >
                {u}
              </Button>
            ))}
          </div>
        </div>
        {room ? (
          <>
            <div className={pair}>
              {field("length")}
              {field("width")}
              {field("height")}
              {field("openings", surface)}
            </div>
            <Label className="min-h-10 cursor-pointer leading-snug">
              <Checkbox
                checked={plan.ceiling}
                onCheckedChange={(v) => update({ ceiling: v === true })}
              />
              {m.ceiling}
            </Label>
          </>
        ) : (
          field("area", surface)
        )}
        <h2 className="border-t pt-4 font-medium">{m.sheet}</h2>
        <div
          role="group"
          aria-label={m.presets}
          className="flex flex-wrap gap-2"
        >
          {sizes[unit].map((dims) => {
            const option = sheet(dims)
            return (
              <Button
                key={dims[1]}
                variant="outline"
                className={action + " flex-auto px-2"}
                dir="ltr"
                onClick={() => update(option)}
              >
                {option.sheetWidth} × {option.sheetLength} {unit}
              </Button>
            )
          })}
        </div>
        <div className={pair}>
          {field("sheetWidth")}
          {field("sheetLength")}
          {field("waste", "%")}
          {field("price", "")}
        </div>
        <Button
          variant="ghost"
          className={action + " justify-self-start"}
          onClick={() => {
            if (cleared) setRoom(true)
            update(cleared ? example(unit) : blank)
          }}
        >
          {cleared ? <BookOpen /> : <Eraser />}
          {cleared ? m.example : m.clear}
        </Button>
      </section>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-muted/30 p-4 sm:p-5">
        <div className={bar}>
          <h2 className="font-medium">{m.estimate}</h2>
          <ToolCopyButton
            key={copy}
            className={action}
            value={copy}
            disabled={!result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div aria-live="polite" aria-atomic="true">
          {result ? (
            <dl className="grid gap-3 tabular-nums">
              {details.map(({ key, value }) => (
                <div
                  key={key}
                  className={
                    bar +
                    (key === "count"
                      ? " rounded-lg bg-muted p-3 font-medium"
                      : " border-b pb-3 text-sm last:border-0 last:pb-0")
                  }
                >
                  <dt>{m[key]}</dt>
                  <dd
                    className={
                      key === "count" ? "text-3xl font-semibold" : "font-medium"
                    }
                    dir="ltr"
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
