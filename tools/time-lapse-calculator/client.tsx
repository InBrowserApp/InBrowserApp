import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  blank,
  calculate,
  example,
  formatPlan,
  modes,
  type Field,
  type Mode,
} from "./core/lapse"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
const fields: Field[] = ["duration", "clip", "interval", "fps", "size"]
const units = {
  duration: "min",
  clip: "s",
  interval: "s",
  fps: "fps",
  size: "MB",
}
export default function TimeLapseCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [mode, setMode] = useState<Mode>("interval")
  const [input, set] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const { errors, result } = calculate(input, mode, lang)
  const shown = fields.filter((k) => k !== mode)
  const empty = shown.every((k) => !input[k].trim())
  const plan = result && formatPlan(result, lang)
  const keys = [
    "photos",
    "clip",
    "interval",
    "duration",
    "last",
    "fps",
    "storage",
  ] as const
  const rows = keys.filter((k) => k !== mode && plan?.[k])
  const copy = plan
    ? [mode, ...rows]
        .map(
          (k) =>
            m[k] +
            " · " +
            (lang === "ar" || lang === "he"
              ? "\u2068" + plan[k] + "\u2069"
              : plan[k])
        )
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className={bar}>
          <h2 className="font-semibold">{m.settings}</h2>
          <Button
            variant="outline"
            className={button}
            onClick={() => {
              set(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <label className="grid gap-1.5 text-sm font-medium">
          {m.solve}
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as Mode)}
            className="h-11 min-w-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
          >
            {modes.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </label>
        {shown.map((k, i) => (
          <div key={k} className="grid min-w-0 gap-1.5">
            <label htmlFor={id + k} className="text-sm font-medium">
              {m[k]}
            </label>
            <div dir="ltr" className="flex items-center gap-2">
              <Input
                ref={i === 0 ? first : undefined}
                id={id + k}
                className="h-11 min-w-0 tabular-nums md:text-base"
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
                aria-describedby={
                  id + k + "unit" + (errors[k] ? " " + id + k + "err" : "")
                }
              />
              <span
                id={id + k + "unit"}
                className="w-10 shrink-0 text-sm text-muted-foreground"
              >
                {units[k]}
              </span>
            </div>
            {errors[k] && (
              <p
                role="alert"
                id={id + k + "err"}
                className="text-sm text-destructive"
              >
                {m.positive}
              </p>
            )}
          </div>
        ))}
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m[mode]}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !plan}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        {plan ? (
          <>
            <output
              aria-label={m[mode]}
              className="rounded-lg bg-muted p-4 text-center text-3xl font-semibold tabular-nums"
            >
              {plan[mode]}
            </output>
            <dl className="grid divide-y">
              {rows.map((k) => (
                <div key={k} className={bar + " py-2.5"}>
                  <dt className="text-sm">{m[k]}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi
                      dir={k === "fps" || k === "storage" ? "ltr" : undefined}
                    >
                      {plan[k]}
                    </bdi>
                  </dd>
                </div>
              ))}
            </dl>
          </>
        ) : !Object.keys(errors).length ? (
          <p className="text-sm">{m.empty}</p>
        ) : null}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </section>
    </div>
  )
}
