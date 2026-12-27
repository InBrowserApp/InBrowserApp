import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  example,
  format,
  factors,
  units,
  type Field,
} from "./core/emissions"
import type english from "./messages/en.json"

export type Messages = typeof english
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
export default function CarEmissionsCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(example)
  const { errors, result } = calculate(input, lang)
  function field(key: Field) {
    const error = errors[key]
    const unit = key !== "people" && {
      key: `${key}Unit` as const,
      choices: units[key],
    }
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + key} className="leading-snug">
          {m[key]}
        </Label>
        <div className="flex min-w-0 gap-2">
          <Input
            id={id + key}
            dir="ltr"
            autoComplete="off"
            inputMode={key === "people" ? "numeric" : "decimal"}
            className="h-11 min-w-0 md:text-base"
            value={input[key]}
            aria-invalid={!!error}
            aria-describedby={error ? id + key + "-error" : undefined}
            onChange={(e) =>
              setInput({
                ...input,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
          />
          {unit && (
            <select
              className={select + " w-32 shrink-0"}
              dir="ltr"
              aria-label={m.unit.replace("{field}", m[key])}
              value={input[unit.key]}
              onChange={(e) =>
                setInput({ ...input, [unit.key]: e.target.value })
              }
            >
              {unit.choices.map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          )}
        </div>
        {error && (
          <p
            role="alert"
            id={id + key + "-error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  function report() {
    if (!result)
      return Object.keys(errors).length ? null : (
        <p role="status" className={panel + " text-muted-foreground"}>
          {m.empty}
        </p>
      )
    const { total, share, intensity, fuel } = result
    const primary = [
      [m.total, format(total, lang) + " kg"],
      [m.share, format(share, lang) + " kg"],
    ]
    const rows = [
      [m.intensity, format(intensity, lang) + " g/" + input.distanceUnit],
      ...(fuel ? [[m.used, format(fuel.amount, lang) + " " + fuel.unit]] : []),
    ]
    const factor =
      fuel &&
      m[input.fuel] +
        " · " +
        m.factor +
        " · \u2066" +
        (factors[input.fuel] / 1000).toLocaleString(lang) +
        " kg CO₂\u2069"
    const copy = [
      ...[
        ...primary,
        [m.distance, input.distance.trim() + " " + input.distanceUnit],
        [m.people, input.people.trim()],
        [
          m[input.mode],
          input[input.mode].trim() +
            " " +
            input[input.mode === "economy" ? "economyUnit" : "ratingUnit"],
        ],
        ...rows,
      ].map((row) => row.join(" · ")),
      factor,
      m.scope,
    ]
      .filter(Boolean)
      .join("\n")
    return (
      <section className={panel + " bg-muted/20"}>
        <div className="grid min-w-0 gap-4 tabular-nums" role="status">
          <dl className="grid gap-3 rounded-lg border bg-card p-4">
            {primary.map(([label, value]) => (
              <div key={label} className={bar}>
                <dt className="font-medium">{label}</dt>
                <dd dir="ltr" className="text-2xl font-semibold">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <dl className="grid gap-2">
            {rows.map(([label, value]) => (
              <div key={label} className={bar}>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd dir="ltr" className="font-semibold">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          {factor && (
            <p className="border-t pt-3 text-sm text-muted-foreground">
              {factor}
            </p>
          )}
        </div>
        <ToolCopyButton
          className={action + " justify-self-start"}
          key={copy}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.copyFailed}
        />
        <p className="text-sm leading-relaxed text-muted-foreground">
          {m.scope}
        </p>
      </section>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2">
      <section className={panel}>
        <div className="flex flex-wrap gap-1 rounded-lg bg-muted p-1">
          {(["economy", "rating"] as const).map((mode) => (
            <Button
              key={mode}
              className={action + " flex-auto"}
              variant={input.mode === mode ? "default" : "ghost"}
              aria-pressed={input.mode === mode}
              onClick={() => setInput({ ...input, mode })}
            >
              {m[mode]}
            </Button>
          ))}
        </div>
        {field("distance")}
        {input.mode === "economy" && (
          <div className="grid min-w-0 gap-2">
            <Label htmlFor={id + "fuel"}>{m.fuel}</Label>
            <select
              id={id + "fuel"}
              className={select}
              value={input.fuel}
              onChange={(e) =>
                setInput({
                  ...input,
                  fuel: e.target.value as keyof typeof factors,
                })
              }
            >
              <option value="gasoline">{m.gasoline}</option>
              <option value="diesel">{m.diesel}</option>
            </select>
          </div>
        )}
        {field(input.mode)}
        {field("people")}
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => setInput(example)}
          >
            <BookOpen data-icon="inline-start" />
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            onClick={() => {
              setInput({
                ...input,
                distance: "",
                economy: "",
                rating: "",
                people: "",
              })
              document.getElementById(id + "distance")?.focus()
            }}
          >
            <Eraser data-icon="inline-start" />
            {m.clear}
          </Button>
        </div>
      </section>
      {report()}
    </div>
  )
}
