import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  example,
  blank,
  calculate,
  sliderDepth,
  lengths,
  volumes,
  shapes,
  type Shape,
} from "./core/tank"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const label = "grid min-w-0 gap-1.5 text-sm font-medium"
const select =
  "h-11 w-full min-w-0 truncate rounded-md border border-input bg-background px-2 text-base font-normal"
function Diagram({ shape, level }: { shape: Shape; level: number }) {
  const id = useId()
  const round = shape === "horizontal"
  const width = shape === "box" ? 176 : round ? 120 : 88
  const x = (220 - width) / 2
  const y = 130 - 120 * level
  const outline = (
    <rect x={x} y="10" width={width} height="120" rx={round ? 60 : 3} />
  )
  return (
    <svg viewBox="0 0 220 140" className="h-36 w-full" aria-hidden="true">
      <defs>
        <clipPath id={id}>{outline}</clipPath>
      </defs>
      <g clipPath={"url(#" + id + ")"}>
        <rect width="220" height="140" className="fill-muted" />
        <rect y={y} width="220" height="120" className="fill-sky-400/50" />
        <path
          d={"M0 " + y + "h220"}
          className="stroke-sky-600 dark:stroke-sky-300"
          strokeWidth="2"
        />
      </g>
      <g fill="none" strokeWidth="2" className="stroke-current">
        {outline}
      </g>
      {[40, 70, 100].map((t) => (
        <path
          key={t}
          d={"M" + (x + width + 6) + " " + t + "h7"}
          className="stroke-muted-foreground"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  )
}
export default function TankVolumeCalculator({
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
  const { errors, max, level, result } = calculate(input, lang)
  const fields = shapes[input.shape]
  const empty = fields.every((k) => !input[k].trim())
  const unit = (key: string) =>
    key === "us" || key === "imperial" ? m[key] : key
  const rows = ["liquid", "space", "capacity", "percent"] as const
  const value = (k: (typeof rows)[number]) =>
    result![k] + (k === "percent" ? "" : " " + unit(input.output))
  function line(title: string, text: string) {
    const measurement =
      lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
    return title + " · " + measurement
  }
  const copy = result
    ? [
        m[input.shape],
        ...fields.map((k) => line(m[k], input[k] + " " + input.unit)),
        ...rows.map((k) => line(m[k], value(k))),
      ].join("\n")
    : ""
  function choice(
    key: "unit" | "output" | "shape",
    title: string,
    options: typeof shapes | typeof lengths | typeof volumes
  ) {
    return (
      <label className={label}>
        {title}
        <select
          disabled={!ready}
          className={select}
          value={input[key]}
          onChange={(e) => set({ ...input, [key]: e.target.value })}
        >
          {Object.keys(options).map((k) => (
            <option key={k} value={k}>
              {key === "shape" ? m[k as Shape] : unit(k)}
            </option>
          ))}
        </select>
      </label>
    )
  }
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.setup}</h2>
          <Button
            variant="outline"
            className={button}
            onClick={() => {
              set(empty ? example : { ...input, ...blank })
              requestAnimationFrame(() =>
                document
                  .getElementById(id + (empty ? "diameter" : fields[0]))
                  ?.focus()
              )
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid grid-cols-1 items-end gap-3 min-[420px]:grid-cols-[minmax(0,1fr)_6rem]">
          {choice("shape", m.shape, shapes)}
          {choice("unit", m.unit, lengths)}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
          {fields.map((k) => (
            <div key={k} className="row-span-3 grid min-w-0 grid-rows-subgrid">
              <label htmlFor={id + k} className="self-end text-sm font-medium">
                {m[k]} <bdi>({input.unit})</bdi>
              </label>
              <Input
                id={id + k}
                className="h-11 min-w-0 tabular-nums md:text-base"
                dir="ltr"
                autoComplete="off"
                inputMode="decimal"
                value={input[k]}
                onChange={(e) =>
                  set({
                    ...input,
                    [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  })
                }
                aria-invalid={!!errors[k]}
                aria-describedby={errors[k] ? id + k + "err" : undefined}
              />
              {errors[k] && (
                <p
                  id={id + k + "err"}
                  className="text-sm text-destructive"
                  role="alert"
                >
                  {m[errors[k]]}
                </p>
              )}
            </div>
          ))}
        </div>
        <label className={label}>
          {m.level}
          <input
            type="range"
            className="h-9 w-full min-w-0 accent-primary"
            disabled={!max}
            min="0"
            max="100"
            step="1"
            value={Math.round(level * 100)}
            aria-valuetext={
              max && input.depth.trim() && !errors.depth
                ? input.depth + " " + input.unit
                : m.empty
            }
            onChange={(e) =>
              set({
                ...input,
                depth: sliderDepth(max!, e.target.valueAsNumber, lang),
              })
            }
          />
        </label>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.liquid}</h2>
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
            <div className="grid gap-2 rounded-lg bg-muted/50 p-3 text-center">
              <Diagram shape={input.shape} level={level} />
              <output
                aria-label={m.liquid}
                className="text-2xl font-semibold tabular-nums"
              >
                <bdi dir="ltr">{value("liquid")}</bdi>
              </output>
            </div>
            <dl className="grid divide-y">
              {rows.slice(1).map((k) => (
                <div key={k} className={bar + " py-2"}>
                  <dt className="text-sm">{m[k]}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi dir="ltr">{value(k)}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          </>
        ) : !Object.keys(errors).length ? (
          <p className="text-sm">{m.empty}</p>
        ) : null}
        {choice("output", m.volumeUnit, volumes)}
      </section>
    </div>
  )
}
