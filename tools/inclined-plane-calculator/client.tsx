import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, blank, type Field } from "./core/incline"
import { Diagram } from "./diagram"
import type english from "./messages/en.json"

export type Messages = typeof english
export default function InclinedPlaneCalculator({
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
  const local = (x: number) =>
    x.toLocaleString(lang, { useGrouping: false, maximumFractionDigits: 10 })
  const example = {
    mass: "10",
    angle: "30",
    static: local(0.4),
    kinetic: local(0.3),
  }
  const [input, setInput] = useState(example)
  const empty = Object.values(input).every((v) => !v.trim())
  const { errors, degrees, result } = calculate(input, lang)
  const status = result?.slides ? m.slide : m.rest
  const comparison = result?.downhill.eq(result.maximum)
    ? "="
    : result?.slides
      ? ">"
      : "<"
  const condition = `mg sin θ ${comparison} μₛ N`
  const isolate = (text: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  const rows = result
    ? (
        [
          "weight",
          "normal",
          "downhill",
          "maximum",
          "friction",
          "net",
          "acceleration",
        ] as const
      ).map((key) => {
        const x = result[key].toNumber()
        const label =
          key === "friction"
            ? result.slides
              ? m.actualKinetic
              : m.actualStatic
            : m[key]
        const value =
          x.toLocaleString(lang, {
            maximumSignificantDigits: 6,
            notation:
              x >= 1e8 || (x > 0 && x < 0.0001) ? "scientific" : "standard",
          }) + (key === "acceleration" ? " m/s²" : " N")
        return { key, label, value }
      })
    : []
  const copy = result
    ? [
        status,
        isolate(condition),
        ...rows.map(({ label, value }) => label + " — " + isolate(value)),
      ].join("\n")
    : ""
  function field(key: Field) {
    const error = errors[key]
    return (
      <div
        key={key}
        className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5"
      >
        <Label className="leading-snug hyphens-auto" htmlFor={id + key}>
          {m[key]}
          {key === "static" ? " μₛ" : key === "kinetic" ? " μₖ" : ""}
        </Label>
        <Input
          id={id + key}
          ref={key === "mass" ? first : undefined}
          inputMode="decimal"
          required
          autoComplete="off"
          dir="ltr"
          className="h-11 tabular-nums md:text-base"
          value={input[key]}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : undefined}
          onChange={(e) => setInput({ ...input, [key]: e.currentTarget.value })}
        />
        {error && (
          <p
            id={id + key + "error"}
            className="text-sm text-destructive"
            role="alert"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="@container grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.setup}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-11 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid gap-3 @[310px]:grid-cols-2">
          {field("mass")}
          {field("angle")}
        </div>
        <input
          type="range"
          aria-label={m.slider}
          min={0}
          max={90}
          step={0.1}
          value={degrees ?? 0}
          aria-valuetext={
            degrees === undefined ? undefined : input.angle.trim() + "°"
          }
          className="h-8 w-full cursor-pointer accent-foreground"
          onChange={(e) =>
            setInput({ ...input, angle: local(e.currentTarget.valueAsNumber) })
          }
        />
        <div className="grid gap-3 @[310px]:grid-cols-2">
          {field("static")}
          {field("kinetic")}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {result && (
          <Diagram
            angle={degrees}
            normal={!result.normal.isZero()}
            friction={!result.friction.isZero()}
          />
        )}
      </fieldset>
      <section className="@container grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.forces}</h2>
          <ToolCopyButton
            value={copy}
            key={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-11 max-w-full whitespace-normal"
          />
        </div>
        <div className="grid min-w-0 gap-3">
          {result ? (
            <>
              <output className="rounded-lg bg-muted p-3 text-center text-lg font-semibold">
                <span>{status}</span>
                <span
                  dir="ltr"
                  className="block text-sm font-normal text-muted-foreground"
                >
                  {condition}
                </span>
              </output>
              <dl className="divide-y">
                {rows.map(({ key, label, value }) => (
                  <div
                    key={key}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3"
                  >
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd dir="ltr" className="font-medium tabular-nums">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {Object.keys(errors).length ? m.fix : m.empty}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
