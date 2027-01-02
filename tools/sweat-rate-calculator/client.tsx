import { useId, useRef, useState, useEffect } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  formatVolume,
  limits,
  type Field,
  type Weight,
  type Fluid,
} from "./core/sweat"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const pair =
  "grid grid-cols-2 gap-3 [&>div]:row-span-3 [&>div]:grid-rows-subgrid [&>div]:gap-1.5"
const empty = {
  kg: { before: "", after: "" },
  lb: { before: "", after: "" },
  mL: { drink: "", urine: "" },
  "US fl oz": { drink: "", urine: "" },
  minutes: "",
}
export default function SweatRateCalculator({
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
  const [weight, setWeight] = useState<Weight>("kg")
  const [fluid, setFluid] = useState<Fluid>("mL")
  const [draft, set] = useState(empty)
  const input = { ...draft[weight], ...draft[fluid], minutes: draft.minutes }
  const hidden = {
    ...draft[weight === "kg" ? "lb" : "kg"],
    ...draft[fluid === "mL" ? "US fl oz" : "mL"],
  }
  const { errors, result, negative } = calculate(input, weight, fluid, lang)
  const format = new Intl.NumberFormat(lang, { useGrouping: false }).format
  const rate = result && formatVolume(result.rate, lang, true)
  const total = result && formatVolume(result.total, lang, false)
  const change =
    result &&
    result.change
      .toNumber()
      .toLocaleString(lang, { signDisplay: "exceptZero" }) +
      " " +
      weight
  const copy =
    rate && total && change
      ? [
          [m.rate, ...rate],
          [m.total, ...total],
          [m.change, change],
        ]
          .map(
            ([label, ...values]) =>
              label +
              " " +
              values
                .map((v) =>
                  lang === "ar" || lang === "he" ? "\u2066" + v + "\u2069" : v
                )
                .join(" · ")
          )
          .concat(m.note)
          .join("\n")
      : ""
  function field(k: Field) {
    const unit =
      k === "minutes" ? null : k === "before" || k === "after" ? weight : fluid
    const error = errors[k]
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + k} className="self-end leading-snug">
          <span>
            {m[k]}{" "}
            {unit && (
              <bdi dir="ltr" className="whitespace-nowrap">
                ({unit})
              </bdi>
            )}
          </span>
        </Label>
        <Input
          id={id + k}
          dir="ltr"
          ref={k === "before" ? first : undefined}
          inputMode={unit ? "decimal" : "numeric"}
          autoComplete="off"
          className="h-11"
          value={input[k]}
          aria-invalid={!!error}
          aria-describedby={error ? id + k + "error" : undefined}
          onChange={(e) => {
            const value = e.target.value.replace(/\p{Bidi_Control}/gu, "")
            set(
              unit
                ? { ...draft, [unit]: { ...draft[unit], [k]: value } }
                : { ...draft, minutes: value }
            )
          }}
        />
        {error && (
          <p
            className="text-sm text-destructive"
            id={id + k + "error"}
            role="alert"
          >
            {m[error].replace("{max}", unit ? format(limits[unit]) : "")}
          </p>
        )}
      </div>
    )
  }
  function selector<T extends string>(
    label: string,
    value: T,
    choices: T[],
    update: (v: T) => void
  ) {
    return (
      <label className="grid content-end gap-1.5 text-sm font-medium">
        {label}
        <select
          dir="ltr"
          className="h-11 min-w-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
          value={value}
          onChange={(e) => update(e.target.value as T)}
        >
          {choices.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.input}</h2>
          <div className="flex flex-wrap gap-1">
            <Button
              size="sm"
              variant="outline"
              className={action}
              onClick={() => {
                setWeight("kg")
                setFluid("mL")
                set({
                  ...empty,
                  kg: { before: format(70), after: format(69.4) },
                  minutes: format(90),
                  mL: { drink: format(500), urine: format(100) },
                })
              }}
            >
              <BookOpen />
              {m.example}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className={action}
              onClick={() => {
                set(empty)
                first.current?.focus()
              }}
            >
              <Eraser />
              {m.clear}
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {selector(m.weight, weight, ["kg", "lb"], setWeight)}
          {selector(m.fluid, fluid, ["mL", "US fl oz"], setFluid)}
        </div>
        <div className={pair}>
          {field("before")}
          {field("after")}
        </div>
        {field("minutes")}
        <div className={pair}>
          {field("drink")}
          {field("urine")}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.rate}</h2>
          <ToolCopyButton
            className={action}
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status" className="grid gap-4 tabular-nums">
          {rate && total && change ? (
            <>
              <div className="grid gap-1">
                <strong className="text-3xl">
                  <bdi dir="ltr">{rate[0]}</bdi>
                </strong>
                <span>
                  <bdi dir="ltr">{rate[1]}</bdi>
                </span>
              </div>
              <dl className="divide-y text-sm">
                <div className={bar + " py-3"}>
                  <dt>{m.total}</dt>
                  <dd className="grid text-end font-medium">
                    {total.map((v) => (
                      <bdi key={v} dir="ltr">
                        {v}
                      </bdi>
                    ))}
                  </dd>
                </div>
                <div className={bar + " py-3"}>
                  <dt>{m.change}</dt>
                  <dd>
                    <bdi dir="ltr">{change}</bdi>
                  </dd>
                </div>
              </dl>
              <p className="text-sm text-muted-foreground">{m.note}</p>
            </>
          ) : negative ? (
            <p className="text-sm text-destructive">{m.negative}</p>
          ) : (
            <p className="text-sm text-muted-foreground">
              {Object.keys(errors).length
                ? "—"
                : Object.values(hidden).some(Boolean)
                  ? m.units
                  : m.empty}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
