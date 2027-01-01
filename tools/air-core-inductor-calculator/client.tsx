import { useState, useId, useEffect, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, example, units, lengths, type Field } from "./core/coil"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const blank = { diameter: "", length: "", turns: "", target: "" }

function Winding() {
  return (
    <svg
      viewBox="0 0 320 138"
      className="mx-auto w-full max-w-sm"
      aria-hidden="true"
      direction="ltr"
      fill="none"
      stroke="currentColor"
    >
      <path
        d="M45 22H68 M45 94H77 M70 102V126 M250 102V126"
        strokeDasharray="3 3"
      />
      <path d="M45 22V94m-4-66 4-6 4 6m-8 60 4 6 4-6 M70 120H148 M172 120H250 M76 116l-6 4 6 4m168-8 6 4-6 4" />
      <g fill="currentColor" stroke="none" fontSize="16" textAnchor="middle">
        <text x="28" y="64">
          D
        </text>
        <text x="160" y="126">
          ℓ
        </text>
      </g>
      <g
        strokeWidth="5"
        strokeLinecap="round"
        className="stroke-amber-800 dark:stroke-amber-600"
      >
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} d={`M${79 + i * 18} 94c21 0 30-72 9-72`} />
        ))}
        <path
          d="M55 8Q70 8 70 22M250 22q14 0 20 30t30 24"
          strokeLinejoin="round"
        />
      </g>
      <g
        strokeWidth="5"
        strokeLinecap="round"
        className="stroke-orange-600 dark:stroke-orange-400"
      >
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} d={`M${70 + i * 18} 22c-21 0-12 72 9 72`} />
        ))}
      </g>
    </svg>
  )
}
export default function AirCoreInductorCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [s, set] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const inverse = s.solve === "turns"
  const known = inverse ? "target" : "turns"
  const empty = ![s.diameter, s.length, s[known]].some((v) => v.trim())
  const { errors, result: r } = calculate(s, lang)
  const number = (n: number, digits = 6) =>
    n.toLocaleString(lang, {
      maximumSignificantDigits: digits,
      useGrouping: false,
      notation: n < 0.0001 || n >= 1e9 ? "scientific" : "standard",
    })
  const title = inverse ? m.ideal : m.estimate
  const display = r
    ? number(
        r.value,
        inverse ? Math.max(6, Math.floor(Math.log10(r.value)) + 3) : 6
      ) + (inverse ? "" : " " + s.unit)
    : ""
  const value = r?.low && display === number(1) ? "< " + number(1) : display
  const rows =
    r?.options.map((o) => [
      number(o.turns, 15),
      number(o.inductance, Math.max(6, String(o.turns).length + 2)) +
        " " +
        s.unit,
    ]) ?? []
  const warnings = [r?.short && m.short, r?.low && m.low].filter(Boolean)
  function line(label: string, expression: string) {
    const text =
      lang === "ar" || lang === "he"
        ? "\u2066" + expression + "\u2069"
        : expression
    return label + " · " + text
  }
  const copy = r
    ? [
        line(m.diameter, s.diameter.trim() + " " + s.dimensions),
        line(m.length, s.length.trim() + " " + s.dimensions),
        line(m[known], s[known].trim() + (inverse ? " " + s.unit : "")),
        line(title, value),
        ...rows.map(([n, l]) => line(m.turns, n + " → " + l)),
        ...warnings,
        m.note,
      ].join("\n")
    : ""
  function field(k: Field) {
    const invalid = errors.has(k)
    return (
      <label key={k} className="grid min-w-0 gap-1.5 text-sm font-medium">
        {m[k]}
        {k === "diameter" ? " (D)" : k === "length" ? " (ℓ)" : ""}
        <Input
          ref={k === "diameter" ? first : undefined}
          inputMode={k === "turns" ? "numeric" : "decimal"}
          autoComplete="off"
          className="h-11 text-base"
          dir="ltr"
          value={s[k]}
          aria-invalid={invalid}
          aria-describedby={invalid ? id + k : undefined}
          onChange={(e) =>
            set({ ...s, [k]: e.target.value.replace(/\p{Bidi_Control}/gu, "") })
          }
        />
        {invalid && (
          <span className="text-destructive" id={id + k} role="alert">
            {k === "turns" ? m.integer : m.invalid}
          </span>
        )}
      </label>
    )
  }
  function select(key: "unit" | "dimensions" | "solve", options: string[]) {
    return (
      <label className="grid min-w-0 gap-1.5 text-sm font-medium">
        {key === "solve" ? <span className="sr-only">{m[key]}</span> : m[key]}
        <select
          dir={key === "solve" ? undefined : "ltr"}
          className="h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
          value={s[key]}
          onChange={(e) => set({ ...s, [key]: e.target.value })}
        >
          {options.map((v) => (
            <option value={v} key={v}>
              {v === "turns" || v === "inductance" ? m[v] : v}
            </option>
          ))}
        </select>
      </label>
    )
  }
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 wrap-anywhere md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.solve}</h2>
          <Button
            className={action}
            variant="outline"
            onClick={() => {
              set(empty ? { ...example, solve: s.solve } : { ...s, ...blank })
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {select("solve", ["inductance", "turns"])}
        <div className="grid grid-cols-2 items-end gap-3">
          {select("dimensions", Object.keys(lengths))}
          {select("unit", Object.keys(units))}
        </div>
        <p className="text-sm text-muted-foreground">{m.units}</p>
        {field("diameter")}
        {field("length")}
        {field(known)}
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{title}</h2>
          <ToolCopyButton
            className={action}
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div aria-live="polite" className="grid min-w-0 gap-3">
          <div className="rounded-lg bg-muted p-4 text-center">
            {r ? (
              <strong className="text-2xl tabular-nums" dir="ltr">
                {value}
              </strong>
            ) : errors.size ? (
              "—"
            ) : (
              m.empty
            )}
          </div>
          {rows.length > 0 && (
            <div className="grid gap-1">
              <p className="text-sm font-medium">{m.whole}</p>
              {rows.map(([n, l]) => (
                <div key={n} className={bar + " border-b py-2 tabular-nums"}>
                  <span>
                    {m.turns} · <bdi>{n}</bdi>
                  </span>
                  <bdi dir="ltr">{l}</bdi>
                </div>
              ))}
            </div>
          )}
          {warnings.map((w) => (
            <p key={String(w)} className="text-sm font-medium text-destructive">
              {w}
            </p>
          ))}
        </div>
        <Winding />
        <p className="text-sm">{m.hint}</p>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
