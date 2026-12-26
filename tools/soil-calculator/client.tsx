import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input as TextInput } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, example, dimensions, type Field } from "./core/soil"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function SoilCalculator({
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
  const bed = input.shape === "bed"
  const blank =
    ![
      bed ? input.length : input.top,
      bed ? input.width : input.bottom,
      input.depth,
      input.bag,
    ].some((v) => v.trim()) &&
    (!input.count.trim() || input.count === "1")
  const order = result?.order
  const copy = [
    m.total,
    ...(result?.rows.map(({ value, unit }) => value + " " + unit) ?? []),
    ...(order
      ? [
          m.bag + ": " + input.bag.trim() + " " + input.units.bag,
          m.bags + ": " + order.bags,
          m.left + ": " + order.left,
        ]
      : []),
  ].join("\n")
  function field(key: Field) {
    const error = errors[key]

    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + key} className="leading-snug">
          {m[key]}
        </Label>
        <div className="flex min-w-0 gap-2">
          <TextInput
            id={id + key}
            className="h-11 min-w-0 flex-1 basis-24 md:text-base"
            dir="ltr"
            autoComplete="off"
            inputMode={key === "count" ? "numeric" : "decimal"}
            value={input[key]}
            aria-invalid={!!error}
            aria-describedby={
              error
                ? id + key + "error"
                : key === "bottom"
                  ? id + "hint"
                  : undefined
            }
            onChange={(e) =>
              setInput({
                ...input,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
          />
          {key !== "count" && (
            <select
              className="h-11 w-20 shrink-0 rounded-md border border-input bg-background px-2"
              dir="ltr"
              aria-label={m[key] + " · " + m.unit}
              value={input.units[key]}
              onChange={(e) =>
                setInput({
                  ...input,
                  units: { ...input.units, [key]: e.target.value },
                })
              }
            >
              {(key === "bag" ? ["L", "ft³"] : dimensions).map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          )}
        </div>
        {key === "bottom" && !error && (
          <p id={id + "hint"} className="text-sm text-muted-foreground">
            {m.straight}
          </p>
        )}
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
                      top: "",
                      bottom: "",
                      depth: "",
                      count: "1",
                      bag: "",
                    }
              )
              requestAnimationFrame(() =>
                document
                  .getElementById(id + (blank || bed ? "length" : "top"))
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
          {(["bed", "pot"] as const).map((shape) => (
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
        <div className="grid gap-3 @min-[23rem]:grid-cols-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {field(bed ? "length" : "top")}
          {field(bed ? "width" : "bottom")}
          {field("depth")}
          {field("count")}
        </div>
        {field("bag")}
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <h2 className="text-lg font-semibold">{m.total}</h2>
        <div aria-live="polite" className="grid min-w-0 gap-4">
          {result ? (
            <>
              <dl className="divide-y">
                {result.rows.map(({ unit, value }) => (
                  <div
                    key={unit}
                    className="flex flex-wrap items-baseline justify-between gap-x-2 py-2"
                  >
                    <dt>
                      <bdi>{unit}</bdi>
                    </dt>
                    <dd className="text-lg font-semibold tabular-nums">
                      <bdi dir="ltr">{value}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              {order && (
                <dl className="grid gap-2 rounded-lg bg-muted p-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <dt>{m.bags}</dt>
                    <dd className="text-2xl font-semibold tabular-nums">
                      <bdi dir="ltr">{order.bags}</bdi>
                    </dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-x-2 text-sm text-muted-foreground">
                    <dt>{m.left}</dt>
                    <dd>
                      <bdi dir="ltr">{order.left}</bdi>
                    </dd>
                  </div>
                </dl>
              )}
            </>
          ) : (
            <p className="text-muted-foreground">{m.empty}</p>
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
