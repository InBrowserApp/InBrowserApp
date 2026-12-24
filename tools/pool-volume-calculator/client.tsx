import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  example,
  blank,
  calculate,
  lengths,
  litersPerHour,
  shapes,
  type Field,
  type Shape,
} from "./core/pool"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const select =
  "h-11 min-w-0 rounded-md border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
function Outline({ shape }: { shape: Shape }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 32"
      className="h-8 w-14 fill-sky-400/25 stroke-sky-700 dark:stroke-sky-300"
      strokeWidth="2"
    >
      {shape === "round" ? (
        <circle cx="30" cy="16" r="14" />
      ) : shape === "ellipse" ? (
        <ellipse cx="30" cy="16" rx="28" ry="14" />
      ) : (
        <rect
          x="2"
          y="2"
          width="56"
          height="28"
          rx={shape === "rectangle" ? 1 : 14}
        />
      )}
    </svg>
  )
}
export default function PoolVolumeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, set] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const { errors, dimensions, result } = calculate(input, lang)
  const fields = [...dimensions, "depth", "deep", "flow"] as const
  const empty = fields.every((k) => !input[k].trim())
  const rows = ["us", "imperial", "area", "average", "time"] as const
  const isolate = (s: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + s + "\u2069" : s
  const copy = result
    ? [
        m[input.shape],
        ...fields
          .filter((k) => input[k].trim() && !errors[k])
          .map(
            (k) =>
              m[k] +
              " · " +
              isolate(
                input[k].trim() + " " + (k === "flow" ? input.rate : input.unit)
              )
          ),
        m.volume + " · " + isolate(result.liters + " · " + result.cubic),
        ...rows
          .filter((k) => result[k])
          .map((k) => m[k] + " · " + isolate(result[k]!)),
      ].join("\n")
    : ""
  function choice(key: "unit" | "rate") {
    return (
      <select
        aria-label={m[key]}
        dir="ltr"
        className={select}
        value={input[key]}
        onChange={(e) => set({ ...input, [key]: e.target.value })}
      >
        {Object.keys(key === "unit" ? lengths : litersPerHour).map((u) => (
          <option key={u}>{u}</option>
        ))}
      </select>
    )
  }
  function field(k: Field) {
    const error = errors[k]
    return (
      <div
        key={k}
        className={
          "row-span-3 grid min-w-0 grid-rows-subgrid" +
          (k === "diameter" ? " col-span-2" : "")
        }
      >
        <label htmlFor={id + k} className="self-end text-sm font-medium">
          {m[k]}{" "}
          <bdi dir="ltr" className={k === "flow" ? "sr-only" : ""}>
            ({k === "flow" ? input.rate : input.unit})
          </bdi>
        </label>
        <Input
          id={id + k}
          dir="ltr"
          className="h-11 min-w-0 tabular-nums md:text-base"
          autoComplete="off"
          inputMode="decimal"
          value={input[k]}
          aria-invalid={!!error}
          aria-describedby={
            error ? id + k + "err" : k === "deep" ? id + "flat" : undefined
          }
          onChange={(e) =>
            set({
              ...input,
              [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
        />
        {k === "deep" && !error && (
          <p id={id + "flat"} className="text-sm text-muted-foreground">
            {m.flat}
          </p>
        )}
        {error && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + k + "err"}
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-semibold" id={id}>
            {m.shape}
          </h2>
          <Button
            variant="outline"
            className={button}
            onClick={() => {
              set(empty ? example : { ...input, ...blank })
              requestAnimationFrame(() =>
                document
                  .getElementById(id + (empty ? "length" : dimensions[0]))
                  ?.focus()
              )
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div
          role="radiogroup"
          aria-labelledby={id}
          className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4"
        >
          {shapes.map((shape) => (
            <label
              key={shape}
              className="flex min-w-0 cursor-pointer flex-col items-center gap-1 rounded-lg border p-2 text-center text-sm has-checked:border-primary has-checked:bg-muted has-focus-visible:ring-2"
            >
              <input
                type="radio"
                className="sr-only"
                name={id}
                checked={input.shape === shape}
                onChange={() => set({ ...input, shape })}
              />
              <Outline shape={shape} />
              {m[shape]}
            </label>
          ))}
        </div>
        <label className={bar + " text-sm font-medium"}>
          {m.unit}
          {choice("unit")}
        </label>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
          {dimensions.map(field)}
          {field("depth")}
          {field("deep")}
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-2 gap-y-1.5">
          {field("flow")}
          <div className="col-start-2 row-start-2 grid">{choice("rate")}</div>
        </div>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.volume}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!result || !ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        {result ? (
          <>
            <output
              aria-label={m.volume}
              className="grid gap-1 rounded-lg bg-muted/50 p-4 text-center tabular-nums"
            >
              <bdi dir="ltr" className="text-3xl font-semibold">
                {result.liters}
              </bdi>
              <bdi dir="ltr">{result.cubic}</bdi>
            </output>
            <dl className="grid divide-y">
              {rows.map(
                (k) =>
                  result[k] && (
                    <div className={bar + " py-3"} key={k}>
                      <dt className="text-sm">{m[k]}</dt>
                      <dd className="font-medium tabular-nums">
                        <bdi dir="ltr">{result[k]}</bdi>
                      </dd>
                    </div>
                  )
              )}
            </dl>
          </>
        ) : !Object.keys(errors).length ? (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        ) : null}
      </section>
    </div>
  )
}
