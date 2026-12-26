import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  blank,
  sheetSizes,
  estimate,
  isOptional,
  type Field,
  type Plan,
} from "./core/estimate"
import type english from "./messages/en.json"

export type Messages = typeof english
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
  const [mode, setMode] = useState<"room" | "area">("room")
  const room = mode === "room"
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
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
          }
        : { length: "16", width: "12", height: "8" }
    return {
      ...blank,
      ...roomSize,
      waste: "10",
      ...sheet(sheetSizes(u, lang)[0]),
    }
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
  const details = rows.flatMap((key) => {
    const value = result?.[key]
    if (!value) return []
    const area = key !== "count" && key !== "cost"
    return [{ key, value: area ? value + " " + surface : value }]
  })
  const line = (label: string, value: string) =>
    label +
    ": " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const copy = result
    ? details
        .map(({ key, value }) => line(m[key], value))
        .concat(
          line(m.sheet, result.size + " " + unit),
          line(m.waste, result.waste)
        )
        .join("\n")
    : ""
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
          required={!isOptional(key)}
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
  const { length, width, height, openings, ceiling, area, ...board } = plan
  const measurements = { length, width, height, openings, ceiling }
  const cleared =
    !Object.values(board).some(Boolean) &&
    !(room ? Object.values(measurements).some(Boolean) : area)
  function resetVisible() {
    const next = cleared ? example(unit) : blank
    if (room) update({ ...next, area })
    else
      update({
        ...next,
        ...measurements,
        area: cleared ? (unit === "m" ? "43" : "320") : "",
      })
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-3 rounded-xl border p-4 sm:p-5"
      >
        <div className={bar}>
          <div
            className="inline-grid max-w-full grid-cols-2 gap-1 rounded-lg bg-muted p-1"
            role="group"
            aria-label={m.mode}
          >
            {(["room", "area"] as const).map((k) => (
              <Button
                className={action + " min-w-0 px-2"}
                key={k}
                variant={mode === k ? "default" : "ghost"}
                aria-pressed={mode === k}
                onClick={() => setMode(k)}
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
          {sheetSizes(unit, lang).map((dims) => {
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
          onClick={resetVisible}
        >
          {cleared ? <BookOpen /> : <Eraser />}
          {cleared ? m.example : m.clear}
        </Button>
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-muted/30 p-4 sm:p-5">
        <div className={bar}>
          <h2 className="font-medium">{m.estimate}</h2>
          <ToolCopyButton
            key={copy}
            className={action}
            value={copy}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div>
          {result ? (
            <dl className="grid gap-3 tabular-nums">
              {details.map(({ key, value }) => (
                <div
                  key={key}
                  aria-live={
                    key === "count" || key === "cost" ? "polite" : undefined
                  }
                  aria-atomic="true"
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
