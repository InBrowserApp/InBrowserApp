import { useState, useId, useEffect, useRef } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Eraser, BookOpen } from "@workspace/ui/icons"
import { calculate, groups, type Unit } from "./core/photon"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const row = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const presets = [405, 532, 633, 1064]
export default function PhotonEnergyCalculator({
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
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 10,
  }).format
  const [raw, setRaw] = useState(format(500))
  const [unit, setUnit] = useState<Unit>("nm")
  const empty = !raw.trim()
  const result = calculate(raw, unit, lang)
  const nm = result?.nm.toSignificantDigits(10).toNumber()
  const invalid = !empty && !result
  const keys = Object.keys(groups) as (keyof typeof groups)[]
  const chosen = keys.find((k) =>
    (groups[k] as readonly Unit[]).includes(unit)
  )!
  function preset(value: number) {
    setUnit("nm")
    setRaw(format(value))
    first.current?.focus()
    queueMicrotask(() => first.current?.select())
  }
  const values = keys.map((key) => {
    const units =
      key === "energy" ? (["eV", "J"] as const) : ([groups[key][0]] as const)
    const text = result
      ? units
          .map((u) => {
            const n = result[u].toSignificantDigits(10)
            const display =
              n.e >= 10 || n.e < -4
                ? format(n.div("1e" + n.e).toNumber()) + "e" + n.e
                : format(n.toNumber())
            return display + "\u00a0" + u
          })
          .join(" · ")
      : ""
    return { key, text }
  })
  const copy = result
    ? values
        .map(
          ({ key, text }) =>
            m[key] +
            " · " +
            (lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text)
        )
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className={row}>
          <h2 className="font-semibold">{m.input}</h2>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              if (empty) preset(500)
              else {
                setRaw("")
                first.current?.focus()
              }
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid min-w-0 gap-1.5">
          <label className="text-sm font-medium" htmlFor={id}>
            {m[chosen]}
          </label>
          <div className="flex gap-2">
            <Input
              id={id}
              ref={first}
              dir="ltr"
              className="h-11 min-w-0 md:text-base"
              autoComplete="off"
              value={raw}
              onFocus={(e) => e.currentTarget.select()}
              onChange={(e) => setRaw(e.target.value)}
              aria-invalid={invalid}
              aria-describedby={id + "unit " + id + "hint"}
            />
            <span className="sr-only" id={id + "unit"}>
              {unit}
            </span>
            <select
              className="h-11 w-28 shrink-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
              dir="ltr"
              aria-label={m.unit}
              value={unit}
              onChange={(e) => setUnit(e.target.value as Unit)}
            >
              {keys.map((k) => (
                <optgroup key={k} label={m[k]}>
                  {groups[k].map((u) => (
                    <option key={u}>{u}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
          <p
            id={id + "hint"}
            role={invalid ? "alert" : undefined}
            className={
              invalid
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {invalid ? m.positive : m.hint}
          </p>
        </div>
        <div className="grid gap-2">
          <h3 className="text-sm font-medium">{m.examples}</h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">
            {presets.map((n) => (
              <Button
                key={n}
                variant="outline"
                className="h-11 px-1"
                onClick={() => preset(n)}
              >
                <bdi dir="ltr">{format(n)} nm</bdi>
              </Button>
            ))}
          </div>
        </div>
        <div className="grid gap-2 border-t pt-4 text-sm">
          <h3 className="font-medium">{m.visible}</h3>
          <div dir="ltr" className="grid gap-1.5">
            <div
              aria-hidden="true"
              className="relative mx-1 h-4 rounded-full bg-[linear-gradient(to_right,#6238ad,#3454ed_18%,#00acd3_28%,#26bb47_39%,#f4df2c_49%,#ff851b_57%,#ed2929_67%,#8b1515)]"
            >
              {nm !== undefined && nm >= 380 && nm <= 780 && (
                <span
                  className="absolute -top-1 h-6 w-1.5 -translate-x-1/2 rounded bg-black ring-2 ring-white"
                  style={{ left: (nm - 380) / 4 + "%" }}
                />
              )}
            </div>
            <div className={row + " text-xs text-muted-foreground"}>
              <span>{format(380)} nm</span>
              <span>{format(780)} nm</span>
            </div>
          </div>
          {nm !== undefined && (nm < 380 || nm > 780) && (
            <p>{nm < 380 ? m.shorter : m.longer}</p>
          )}
        </div>
      </fieldset>
      <section className={panel}>
        <div className={row}>
          <h2 className="font-semibold">{m.result}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        <div role="status" className="grid gap-3 tabular-nums">
          {result ? (
            <dl className="grid min-w-0 gap-3">
              {values.map(({ key, text }) => (
                <div
                  key={key}
                  className={
                    key === "energy"
                      ? "order-first grid min-w-0 gap-1 border-b pb-4"
                      : row
                  }
                >
                  <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                  <dd
                    className={
                      key === "energy" ? "text-lg font-semibold" : "font-medium"
                    }
                  >
                    <bdi dir="ltr">{text}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">
              {invalid ? "—" : m.empty}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
