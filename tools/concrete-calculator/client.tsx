import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input as TextInput } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  example,
  shapes,
  lengths,
  yields,
  volumes,
  type Field,
} from "./core/concrete"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function ConcreteCalculator({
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
    input.yield ||
    (rectangle ? input.length || input.width : input.diameter)
  )
  const copy = result
    ? [
        ...result.rows.map(
          (r) =>
            m.net +
            ": " +
            r.net +
            " " +
            r.unit +
            " · " +
            m.order +
            ": " +
            r.order +
            " " +
            r.unit
        ),
        ...(result.bags ? [m.bags + ": " + result.bags] : []),
      ].join("\n")
    : ""
  function field(key: Field) {
    const error = errors[key]
    const unit = key === "quantity" || key === "extra" ? null : input.units[key]
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + key} className="leading-snug">
          {m[key]}
        </Label>
        <div className="flex min-w-0 gap-2">
          <TextInput
            id={id + key}
            className="h-11 min-w-0 md:text-base"
            dir="ltr"
            autoComplete="off"
            inputMode={key === "quantity" ? "numeric" : "decimal"}
            value={input[key]}
            aria-invalid={!!error}
            aria-describedby={error ? id + key + "error" : undefined}
            onChange={(e) => setInput({ ...input, [key]: e.target.value })}
          />
          {unit && (
            <select
              className="h-11 w-20 shrink-0 rounded-md border border-input bg-background px-2"
              dir="ltr"
              aria-label={m[key] + " · " + m.unit}
              value={unit}
              onChange={(e) =>
                setInput({
                  ...input,
                  units: { ...input.units, [key]: e.target.value },
                })
              }
            >
              {Object.keys(key === "yield" ? yields : lengths).map((u) => (
                <option key={u}>{u}</option>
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
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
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
                      diameter: "",
                      depth: "",
                      quantity: "1",
                      extra: "0",
                      yield: "",
                    }
              )
              requestAnimationFrame(() =>
                document
                  .getElementById(
                    id + (blank || rectangle ? "length" : "diameter")
                  )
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
          <>
            {field("length")}
            {field("width")}
          </>
        ) : (
          field("diameter")
        )}
        {field("depth")}
        <div className="grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {field("quantity")}
          {field("extra")}
        </div>
        {field("yield")}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <div className="grid min-w-0 gap-5 rounded-xl border bg-card p-4 sm:p-5">
        <div aria-live="polite" className="grid gap-4">
          <table className="w-full table-fixed text-start tabular-nums">
            <thead>
              <tr>
                {[m.unit, m.net, m.order].map((s, i) => (
                  <th
                    key={s}
                    scope="col"
                    className={
                      "pb-3 text-start text-xs font-medium sm:text-sm " +
                      (i === 0 ? "w-12 sm:w-16" : "ps-2")
                    }
                  >
                    {i === 0 ? <span className="sr-only">{s}</span> : s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.keys(volumes).map((unit, i) => (
                <tr key={unit} className="border-t">
                  <th scope="row" className="py-3 text-start font-medium">
                    <bdi dir="ltr">{unit}</bdi>
                  </th>
                  <td className="ps-2">
                    <bdi dir="ltr">{result?.rows[i]?.net ?? "—"}</bdi>
                  </td>
                  <td className="ps-2 text-lg font-semibold">
                    <bdi dir="ltr">{result?.rows[i]?.order ?? "—"}</bdi>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {input.yield.trim() && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
              <span>{m.bags}</span>
              <strong className="text-2xl tabular-nums">
                {result?.bags ?? "—"}
              </strong>
            </div>
          )}
        </div>
        <ToolCopyButton
          key={copy}
          value={copy}
          disabled={!ready}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className="h-auto min-h-10 max-w-full justify-self-start whitespace-normal"
        />
      </div>
    </div>
  )
}
