import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input as TextInput } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, example, shapes, options, type Field } from "./core/gravel"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function GravelCalculator({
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
  const { errors, result } = calculate(input, lang)
  const rectangle = input.shape === "rectangle"
  const blank = !(
    input.depth ||
    input.price ||
    input.extra ||
    input.density ||
    (rectangle ? input.length || input.width : input.area)
  )
  const label = (unit: string) => (unit === "ton" ? m.ton : unit)
  const lines =
    result?.rows
      .filter((row) => row.value)
      .map(({ unit, value }) => value + " " + label(unit)) ?? []
  if (result?.cost) lines.push(m.cost + ": " + result.cost)
  const copy = [m.order, ...lines].join("\n")
  function field(key: Field) {
    const error = errors[key]

    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + key} className="leading-snug">
          {m[key]}
        </Label>
        <div
          className={
            key === "price" ? "flex flex-wrap gap-2" : "flex min-w-0 gap-2"
          }
        >
          <TextInput
            id={id + key}
            className="h-11 min-w-0 flex-1 basis-24 md:text-base"
            dir="ltr"
            autoComplete="off"
            inputMode="decimal"
            value={input[key]}
            aria-invalid={!!error}
            aria-describedby={error ? id + key + "error" : undefined}
            onChange={(e) =>
              setInput({
                ...input,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
          />
          {key !== "extra" && (
            <select
              className={`h-11 max-w-full shrink-0 rounded-md border border-input bg-background px-2 ${key === "price" ? "w-auto" : key === "density" ? "w-28" : "w-20"}`}
              dir={key === "price" ? "auto" : "ltr"}
              aria-label={m[key] + " · " + m.unit}
              value={input.units[key]}
              onChange={(e) =>
                setInput({
                  ...input,
                  units: { ...input.units, [key]: e.target.value },
                })
              }
            >
              {options[key].map((u) => (
                <option key={u} value={u}>
                  {label(u)}
                </option>
              ))}
            </select>
          )}
        </div>
        {error && (
          <p
            id={id + key + "error"}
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
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="@container grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.shape}</span>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => {
              setInput(
                blank
                  ? example
                  : {
                      ...input,
                      length: "",
                      width: "",
                      area: "",
                      depth: "",
                      density: "",
                      extra: "",
                      price: "",
                    }
              )
              requestAnimationFrame(() =>
                document
                  .getElementById(id + (blank || rectangle ? "length" : "area"))
                  ?.focus()
              )
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        <div
          className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,9.5rem),1fr))] gap-2"
          role="group"
          aria-label={m.shape}
        >
          {shapes.map((shape) => (
            <label
              key={shape}
              className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border p-2 text-sm has-checked:border-primary has-checked:bg-muted"
            >
              <input
                type="radio"
                name={id}
                className="shrink-0 accent-primary"
                checked={input.shape === shape}
                onChange={() => setInput({ ...input, shape })}
              />
              {m[shape]}
            </label>
          ))}
        </div>
        {rectangle ? (
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
            {field("length")}
            {field("width")}
          </div>
        ) : (
          field("area")
        )}
        <div className="grid grid-cols-1 gap-3 @min-[19rem]:grid-cols-[1.5fr_1fr] [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {field("depth")}
          {field("extra")}
        </div>
        {field("density")}
        <p className="-mt-2 text-sm text-muted-foreground">{m.hint}</p>
        {field("price")}
      </fieldset>
      <section className="@container grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <h2 className="text-lg font-semibold">{m.order}</h2>
        <div aria-live="polite" className="grid min-w-0 gap-4">
          {result ? (
            <>
              {[m.volume, m.weight].map((title, i) => (
                <div key={title} className="grid min-w-0 gap-1">
                  <h3 className="text-sm text-muted-foreground">{title}</h3>
                  <dl className="divide-y">
                    {result.rows
                      .slice(i * 3, i * 3 + 3)
                      .map(({ unit, value }) => (
                        <div
                          key={unit}
                          className="flex flex-wrap items-baseline justify-between gap-x-2 py-1.5"
                        >
                          <dt>
                            <bdi>{label(unit)}</bdi>
                          </dt>
                          <dd className="text-lg font-semibold tabular-nums">
                            <bdi dir="ltr">{value ?? "—"}</bdi>
                          </dd>
                        </div>
                      ))}
                  </dl>
                </div>
              ))}
              {input.price.trim() && (
                <div className="flex flex-wrap items-baseline justify-between gap-2 rounded-lg bg-muted p-3">
                  <span>{m.cost}</span>
                  <strong className="text-xl tabular-nums">
                    <bdi dir="ltr">{result.cost ?? "—"}</bdi>
                  </strong>
                </div>
              )}
            </>
          ) : (
            !errors.extra && <p className="text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <ToolCopyButton
          key={copy}
          value={copy}
          disabled={!ready || !result}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className="h-auto min-h-10 max-w-full justify-self-start whitespace-normal"
        />
      </section>
    </div>
  )
}
