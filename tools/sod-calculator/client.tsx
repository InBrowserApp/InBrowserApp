import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { estimate, example, type Field, type Mode, type Unit } from "./core/sod"
import type english from "./messages/en.json"

export type Messages = typeof english
const action = "h-auto min-h-10 whitespace-normal"
const pair =
  "grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"
export default function SodCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [unit, setUnit] = useState<Unit>("m")
  const [mode, setMode] = useState<Mode>("area")
  const [plans, setPlans] = useState(() => ({
    m: example("m"),
    ft: example("ft"),
  }))
  const plan = plans[unit]
  const square = unit + "²"
  const { result: r, errors } = estimate(plan, mode, lang)
  function field(key: Field, suffix = "") {
    const error = errors[key]
    const name = id + key
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={name} className="block leading-snug">
          {m[key]} {suffix && <bdi dir="ltr">({suffix})</bdi>}
        </Label>
        <Input
          id={name}
          className="h-11 md:text-base"
          dir="ltr"
          autoComplete="off"
          inputMode={key === "pack" ? "numeric" : "decimal"}
          value={plan[key]}
          placeholder={key === "extra" ? "0" : undefined}
          required={key !== "price" && key !== "extra"}
          aria-invalid={!!error}
          aria-describedby={error ? name + "error" : undefined}
          onChange={(e) =>
            setPlans({
              ...plans,
              [unit]: {
                ...plan,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              },
            })
          }
        />
        {error && (
          <p
            id={name + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  function toggle<T extends string>(
    keys: T[],
    selected: T,
    change: (key: T) => void,
    label: (key: T) => string
  ) {
    return (
      <div className="flex flex-wrap gap-1 rounded-lg bg-muted p-1">
        {keys.map((key) => (
          <Button
            type="button"
            size="sm"
            className={action + " min-w-12 flex-1"}
            key={key}
            variant={selected === key ? "default" : "ghost"}
            aria-pressed={selected === key}
            onClick={() => change(key)}
          >
            {label(key)}
          </Button>
        ))}
      </div>
    )
  }
  const area = (n?: string) => n && n + " " + square
  const cost = (value?: string): [string, string][] =>
    value ? [[m.cost, value]] : []
  const sections = [
    {
      title: m.rolls,
      value: r?.rolls,
      rows: [
        [m.full, r?.full],
        [m.loose, r?.loose],
        [m.surplus, area(r?.mixed.surplus)],
        ...cost(r?.mixed.cost),
      ],
    },
    {
      title: m.whole,
      value: undefined,
      rows: [
        [m.pallets, r?.pallets],
        [m.quantity, r?.quantity],
        [m.surplus, area(r?.whole.surplus)],
        ...cost(r?.whole.cost),
      ],
    },
  ] as const
  const line = (label: string, value?: string) =>
    !value
      ? label
      : label +
        ": " +
        (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const copy = r
    ? [
        line(m.target, area(r.target)),
        ...sections.flatMap((s) => [
          line(s.title, s.value),
          ...s.rows.map(([label, v]) => line(label, v)),
        ]),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        aria-label={m.lawn}
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.lawn}</h2>
          {toggle<Unit>(["m", "ft"], unit, setUnit, (k) => k + "²")}
        </div>
        {toggle<Mode>(["area", "rectangle"], mode, setMode, (k) => m[k])}
        {mode === "area" ? (
          field("area", square)
        ) : (
          <div className={pair}>
            {field("length", unit)}
            {field("width", unit)}
          </div>
        )}
        {field("extra", "%")}
        <div className="grid gap-1 border-t pt-4">
          <h2 className="font-medium">{m.supply}</h2>
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        </div>
        <div className={pair}>
          {field("coverage", square)}
          {field("pack")}
        </div>
        {field("price")}
        <Button
          variant="outline"
          className={action + " justify-self-start"}
          onClick={() => setPlans({ ...plans, [unit]: example(unit) })}
        >
          {m.reset}
        </Button>
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-muted/30 p-4 tabular-nums sm:p-5">
        <div className="flex flex-wrap justify-between gap-2">
          {m.target}
          <bdi dir="ltr">{area(r?.target) ?? "—"}</bdi>
        </div>
        {sections.map(({ title, value, rows }, i) => (
          <div key={title} className="grid gap-3 border-t pt-4">
            <h2 className="grid gap-1 font-medium" aria-live="polite">
              {title}
              {i === 0 && (
                <bdi dir="ltr" className="text-3xl font-semibold">
                  {value ?? "—"}
                </bdi>
              )}
            </h2>
            <dl className="grid gap-2">
              {rows.map(([label, v]) => (
                <div
                  key={label}
                  className="flex flex-wrap items-center justify-between gap-2"
                >
                  <dt>{label}</dt>
                  <dd dir="ltr" className="text-lg font-semibold">
                    {v ?? "—"}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
        <ToolCopyButton
          key={copy}
          disabled={!ready}
          value={copy}
          className={action + " justify-self-start"}
          variant="default"
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
