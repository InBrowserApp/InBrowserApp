import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { RotateCcw, TriangleAlert } from "@workspace/ui/icons"
import { calculate, example, type Layout } from "./core/wiring"
import { Diagram } from "./components/diagram"
import type english from "./messages/en.json"

export type Messages = typeof english
const card =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const select = "h-11 w-full rounded-lg border border-input bg-background px-2"
const pair =
  "grid gap-3 @min-[21rem]:grid-cols-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"

export default function SubwooferWiringCalculator({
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
  const [index, setIndex] = useState(0)
  const { layouts, invalid } = calculate(input, lang)
  const selected = layouts[index]

  function summary(layout: Layout) {
    return layout.coil === "svc"
      ? m[layout.connection]
      : m[layout.coil] + " · " + m[layout.connection]
  }
  const copy = selected
    ? [
        m.count + "\t" + input.count.toLocaleString(lang),
        m.coils + "\t" + (input.dual ? m.dvc : m.svc),
        m.rating + "\t" + input.rating.trim(),
        summary(selected),
        m.each + "\t" + selected.each,
        m.load + "\t" + selected.load,
        ...(input.minimum.trim()
          ? [m.minimum + "\t" + input.minimum.trim()]
          : []),
        selected.low ? m.warning : m.check,
      ].join("\n")
    : ""

  function field(key: "rating" | "minimum") {
    const error = invalid.has(key)
    return (
      <div className="grid min-w-0 gap-1.5" key={key}>
        <Label htmlFor={id + key} className="leading-snug">
          {m[key]}
        </Label>
        <Input
          id={id + key}
          autoComplete="off"
          inputMode="decimal"
          dir="ltr"
          className="h-11 md:text-base"
          value={input[key]}
          aria-invalid={error}
          aria-describedby={
            error
              ? id + key + "error"
              : key === "minimum"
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
        {error && (
          <p
            id={id + key + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={card + " @container"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.setup}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => {
              setInput(example)
              setIndex(0)
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div className={pair}>
          <div className="grid min-w-0 gap-1.5">
            <Label htmlFor={id + "count"} className="leading-snug">
              {m.count}
            </Label>
            <select
              id={id + "count"}
              className={select}
              value={input.count}
              onChange={(e) => {
                setIndex(0)
                setInput({ ...input, count: Number(e.target.value) })
              }}
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n.toLocaleString(lang)}
                </option>
              ))}
            </select>
          </div>
          <div className="grid min-w-0 gap-1.5">
            <Label htmlFor={id + "coils"} className="leading-snug">
              {m.coils}
            </Label>
            <select
              id={id + "coils"}
              className={select}
              value={input.dual ? "dvc" : "svc"}
              onChange={(e) => {
                setIndex(0)
                setInput({ ...input, dual: e.target.value === "dvc" })
              }}
            >
              <option value="svc">{m.svc}</option>
              <option value="dvc">{m.dvc}</option>
            </select>
          </div>
        </div>
        <div className={pair}>
          {field("rating")}
          {field("minimum")}
        </div>
        <p id={id + "hint"} className="-mt-2 text-sm text-muted-foreground">
          {m.hint}
        </p>
        {selected && (
          <div
            role="group"
            aria-label={m.options}
            className="grid gap-2 border-t pt-4"
          >
            <h2 className="mb-1 font-medium">{m.options}</h2>
            {layouts.map((layout, i) => (
              <label
                key={layout.coil + layout.connection}
                aria-labelledby={id + "label" + i}
                className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm has-checked:border-primary has-checked:bg-muted"
              >
                <input
                  type="radio"
                  name={id}
                  className="shrink-0 accent-primary"
                  checked={index === i}
                  onChange={() => setIndex(i)}
                />
                <span
                  id={id + "label" + i}
                  className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-1"
                >
                  <span className="min-w-0 flex-1 basis-32">
                    {summary(layout)}
                  </span>
                  <span className="grid min-w-0 justify-items-end gap-0.5">
                    <bdi dir="ltr" className="font-semibold tabular-nums">
                      {layout.load}
                    </bdi>
                    {layout.low && (
                      <span className="text-xs font-medium text-destructive">
                        {m.low}
                      </span>
                    )}
                  </span>
                </span>
              </label>
            ))}
          </div>
        )}
      </fieldset>
      <section className={card}>
        <div aria-live="polite" className="grid min-w-0 gap-2">
          <h2 className="font-medium">{m.load}</h2>
          {selected ? (
            <>
              <bdi
                dir="ltr"
                className="justify-self-start text-3xl font-semibold tabular-nums"
              >
                {selected.load}
              </bdi>
              <p className="text-sm text-muted-foreground">
                {m.each} <bdi dir="ltr">{selected.each}</bdi>
              </p>
              {selected.low && (
                <p className="flex items-start gap-2 rounded-lg bg-destructive/10 p-3 text-sm font-medium text-destructive">
                  <TriangleAlert className="mt-0.5 size-4 shrink-0" />
                  {m.warning}
                </p>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {invalid.size ? m.invalid : m.empty}
            </p>
          )}
        </div>
        {selected && (
          <>
            <figure className="grid min-w-0 gap-2 border-t pt-4">
              <h3 className="text-sm font-medium">{summary(selected)}</h3>
              <Diagram
                layout={selected}
                label={m.diagram + " · " + summary(selected)}
              />
              <figcaption className="text-sm text-muted-foreground">
                {m.legend}
              </figcaption>
            </figure>
            <p className="text-sm text-muted-foreground">{m.check}</p>
            <ToolCopyButton
              value={copy}
              key={copy}
              disabled={!ready}
              variant="default"
              size="default"
              className="h-auto min-h-11 whitespace-normal"
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </>
        )}
      </section>
    </div>
  )
}
