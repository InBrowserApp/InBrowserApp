/// <reference lib="es2023.intl" />
import { useId, useRef, useState, useEffect } from "react"
import type Decimal from "decimal.js"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  example,
  primary,
  flows,
  volumes,
  type Field,
} from "./core/pump"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const units = {
  volume: "volumeUnit",
  flow: "flowUnit",
  second: "secondUnit",
} as const
const blank = {
  ...example,
  volume: "",
  flow: "",
  target: "",
  second: "",
  hours: "",
  minutes: "",
}
export default function PoolPumpRunTimeCalculator({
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
  const [s, set] = useState(example)
  const { errors, result: r } = calculate(s, lang)
  const timeError = errors.has("hours") || errors.has("minutes")
  const empty =
    primary.every((k) => !s[k].trim()) &&
    (!s.fixed || !(s.hours + s.minutes + s.second).trim())
  function field(k: Field) {
    const timer = k === "hours" || k === "minutes"
    const key =
      k === "volume" || k === "flow" || k === "second" ? units[k] : null
    const error = errors.has(k)
    return (
      <div key={k} className="grid min-w-0 grid-cols-1 content-start gap-1.5">
        <label htmlFor={id + k} className="text-sm font-medium">
          {m[k]}
        </label>
        <div className="flex min-w-0 gap-2">
          <Input
            ref={k === "volume" ? first : undefined}
            id={id + k}
            autoComplete="off"
            placeholder={timer ? "0" : undefined}
            dir="ltr"
            className="h-11 min-w-0 text-base tabular-nums"
            inputMode={timer ? "numeric" : "decimal"}
            value={s[k]}
            onChange={(e) =>
              set({
                ...s,
                [k]: e.currentTarget.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
            aria-invalid={error}
            aria-describedby={
              error ? id + (timer ? "time" : k) + "error" : undefined
            }
          />
          {key && (
            <select
              className="h-11 w-32 shrink-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
              dir="ltr"
              aria-label={m[key]}
              value={s[key]}
              onChange={(e) => set({ ...s, [key]: e.currentTarget.value })}
            >
              {Object.keys(k === "volume" ? volumes : flows).map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          )}
        </div>
        {!timer && error && (
          <p
            id={id + k + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {k === "target" ? m.targetError : m.positive}
          </p>
        )}
      </div>
    )
  }
  const number = new Intl.NumberFormat(lang).format
  const duration = (n: Decimal) =>
    m.duration
      .replace("{hours}", number(BigInt(n.divToInt(60).toFixed())))
      .replace("{minutes}", number(n.mod(60).toNumber()))
  const isolate = (text: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  function amount(n: Decimal) {
    const options =
      n.gt(0) && n.lt("0.001")
        ? { maximumSignificantDigits: 3 }
        : { maximumFractionDigits: 4 }
    const value = new Intl.NumberFormat(lang, options).format(
      n.toFixed() as `${number}`
    )
    return isolate(value + " " + s.volumeUnit)
  }
  const needs = (k: Field) => errors.has(k) || !s[k].trim()
  const pending = primary.filter(needs).map((k) => m[k])
  if (s.fixed) {
    if (needs("second")) pending.push(m.second)
    if (timeError || !(s.hours + s.minutes).trim()) pending.push(m.scheduled)
  }
  const title = s.fixed ? m.remaining : m.timer
  const warning = r?.over ? m.over : r?.met ? m.met : m.rounded
  const rows = r
    ? [
        [m.main, isolate(s.flow + " " + s.flowUnit)],
        [m.one, duration(r.one)],
        [m.goal, amount(r.goal)],
        ...(s.fixed
          ? [
              [
                m.scheduled,
                duration(r.fixed) +
                  " · " +
                  isolate(s.second + " " + s.secondUnit),
              ],
              [m.credited, amount(r.credited)],
              [m.left, amount(r.left)],
              [m.total, duration(r.total)],
            ]
          : []),
      ]
    : []
  const copy = r
    ? [
        [m.volume, isolate(s.volume + " " + s.volumeUnit)],
        [m.target, s.target],
        [title, duration(r.minutes)],
        ...rows,
      ]
        .map((row) => row.join(" · "))
        .concat(warning, m.note)
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.settings}</h2>
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              set(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{m.units}</p>
        {primary.map(field)}
        <label className="flex items-center gap-2 border-t pt-4 text-sm font-medium">
          <input
            type="checkbox"
            className="size-5 shrink-0"
            checked={s.fixed}
            onChange={(e) => set({ ...s, fixed: e.target.checked })}
          />
          {m.fixed}
        </label>
        {s.fixed && (
          <>
            {field("second")}
            <div className="grid grid-cols-2 items-end gap-3">
              {field("hours")}
              {field("minutes")}
            </div>
            {timeError && (
              <p
                role="alert"
                className="text-sm text-destructive"
                id={id + "timeerror"}
              >
                {m.timeError}
              </p>
            )}
          </>
        )}
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{title}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            className={action}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div
          aria-live="polite"
          className="grid min-w-0 gap-2 rounded-lg bg-muted p-4 text-center"
        >
          {r ? (
            <>
              <strong className="text-2xl tabular-nums">
                {duration(r.minutes)}
              </strong>
              <p
                className={
                  r.over
                    ? "text-sm font-medium text-destructive"
                    : "text-sm text-muted-foreground"
                }
              >
                {warning}
              </p>
            </>
          ) : empty ? (
            m.empty
          ) : (
            <>
              <span>{m.check}</span>
              <span>{pending.join(" · ")}</span>
            </>
          )}
        </div>
        {r && (
          <dl className="divide-y">
            {rows.map(([label, text]) => (
              <div key={label} className={bar + " py-2.5"}>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="font-medium tabular-nums">{text}</dd>
              </div>
            ))}
          </dl>
        )}
        <p className="text-sm leading-relaxed text-muted-foreground">
          {m.note}
        </p>
      </section>
    </div>
  )
}
