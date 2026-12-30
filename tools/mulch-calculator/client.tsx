import { useState, useId, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  estimate,
  initial,
  type Unit,
  type Mode,
  type Field,
} from "./core/mulch"
import type english from "./messages/en.json"
export type Messages = typeof english
const pair =
  "grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark max-[400px]:text-sm"
export default function MulchCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [unit, setUnit] = useState<Unit>("m")
  const [plans, setPlans] = useState(() => ({
    m: initial("m"),
    ft: initial("ft"),
  }))
  const plan = plans[unit]
  const { mode } = plan
  const metric = unit === "m"
  const depth = metric ? "cm" : "in",
    bag = metric ? "L" : "ft³",
    bulk = metric ? "m³" : "yd³"
  const { errors, result: r } = estimate(plan, unit, lang)
  const base = initial(unit, mode)
  const pristine = (Object.keys(base) as (keyof typeof plan)[]).every(
    (k) => plan[k] === base[k]
  )
  function field(key: Field, suffix?: string) {
    const name = id + key
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={name} className="block leading-snug">
          {m[key].replace("{unit}", bulk)}{" "}
          {suffix && <bdi dir="ltr">({suffix})</bdi>}
        </Label>
        <Input
          id={name}
          dir="ltr"
          className="h-11 md:text-base"
          autoComplete="off"
          inputMode="decimal"
          value={plan[key]}
          placeholder={key === "existing" ? "0" : undefined}
          onChange={(e) =>
            setPlans({
              ...plans,
              [unit]: {
                ...plan,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              },
            })
          }
          aria-invalid={!!error}
          aria-describedby={error ? name + "error" : undefined}
        />
        {error && (
          <p
            role="alert"
            id={name + "error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  const amount = r ? r.bulk + " " + bulk + " · " + r.volume + " " + bag : "—"
  const rows = [
    [m.topup, r ? r.topup + " " + depth : "—"],
    [m.bags, r?.bags ?? "—"],
    [m.left, r ? r.left + " " + bag : "—"],
    ...(r?.bagCost ? [[m.bagCost, r.bagCost]] : []),
    ...(r?.bulkCost ? [[m.bulkCost, r.bulkCost]] : []),
  ]
  const copy = r
    ? [[m.needed, amount], ...rows]
        .map(
          ([label, value]) =>
            label +
            ": " +
            (lang === "ar" || lang === "he"
              ? "\u2066" + value + "\u2069"
              : value)
        )
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id}>{m.units}</Label>
          <Button
            variant="ghost"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => {
              setPlans({ ...plans, [unit]: initial(unit, mode, pristine) })
              document
                .getElementById(id + (mode === "area" ? "area" : "length"))
                ?.focus()
            }}
          >
            {pristine ? <BookOpen /> : <Eraser />}
            {pristine ? m.example : m.clear}
          </Button>
        </div>
        <select
          className={select}
          id={id}
          value={unit}
          onChange={(e) => setUnit(e.target.value as Unit)}
        >
          <option value="m">{m.metric} (m², cm)</option>
          <option value="ft">{m.us} (ft², in)</option>
        </select>
        <div className="grid min-w-0 gap-2">
          <Label htmlFor={id + "mode"}>{m.mode}</Label>
          <select
            className={select}
            id={id + "mode"}
            value={mode}
            onChange={(e) =>
              setPlans({
                ...plans,
                [unit]: { ...plan, mode: e.target.value as Mode },
              })
            }
          >
            <option value="area">{m.area}</option>
            <option value="rectangle">{m.rectangle}</option>
          </select>
        </div>
        {mode === "area" ? (
          field("area", unit + "²")
        ) : (
          <div className={pair}>
            {field("length", unit)}
            {field("width", unit)}
          </div>
        )}
        <div className={pair}>
          {field("depth", depth)}
          {field("existing", depth)}
        </div>
        {field("bag", bag)}
        <h2 className="border-t pt-4 font-medium">{m.prices}</h2>
        <div className={pair}>
          {field("perBag")}
          {field("perBulk")}
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30 tabular-nums"}>
        <h2 className="font-medium">{m.needed}</h2>
        <output aria-label={m.needed} className="text-2xl font-semibold">
          <bdi dir="ltr">{amount}</bdi>
        </output>
        {r?.enough && <p role="status">{m.enough}</p>}
        <dl className="grid gap-3 border-t pt-4">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="flex flex-wrap items-center justify-between gap-2"
            >
              <dt>{label}</dt>
              <dd dir="ltr" className="font-medium">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        {!r && !Object.keys(errors).length && (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
        <ToolCopyButton
          key={copy}
          value={copy}
          disabled={!ready}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className="h-auto min-h-11 max-w-full whitespace-normal"
        />
      </section>
    </div>
  )
}
