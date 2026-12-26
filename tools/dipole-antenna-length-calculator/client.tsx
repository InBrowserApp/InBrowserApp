import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  dimensions,
  meters,
  type Field,
  type Unit,
} from "./core/dip"
import type english from "./messages/en.json"
export type Messages = typeof english

const blank = { target: "", measured: "", current: "" }
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
function Dipole() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 55"
      className="mx-auto w-full max-w-sm"
      fill="none"
      stroke="currentColor"
    >
      <path
        d="M8 18V7h137v11M175 18V7h137v11"
        className="stroke-muted-foreground"
        strokeDasharray="4 3"
      />
      <path
        d="M8 24h137m30 0h137"
        strokeWidth="4"
        strokeLinecap="round"
        className="stroke-sky-700 dark:stroke-sky-400"
      />
      <path d="M145 24h11v29m8 0V24h11" strokeWidth="2" />
      <rect
        x="145"
        y="17"
        width="30"
        height="14"
        rx="4"
        className="fill-card"
        strokeWidth="2"
      />
      <path d="M152 24h4m8 0h4" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
export default function DipoleCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, set] = useState(blank)
  const [retune, tune] = useState(false)
  const [unit, setUnit] = useState<Unit>("m")
  const fields: Field[] = retune
    ? ["target", "measured", "current"]
    : ["target"]
  const empty = fields.every((key) => !input[key].trim())
  const { errors, leg, change } = calculate(input, unit, retune, lang)
  const note = retune ? m.tuneHint : m.hint
  const rows: [string, number][] = []
  if (leg) {
    if (change) rows.push([change < 0 ? m.trim : m.add, Math.abs(change)])
    rows.push([m.leg, leg], [m.total, 2 * leg])
  }
  const results = rows.map(([label, length]) => ({
    label,
    values: dimensions(length, lang),
  }))
  const copy = leg
    ? [
        ...fields.map(
          (key) =>
            m[key] +
            " \u2066" +
            input[key].trim() +
            " " +
            (key === "current" ? unit : "MHz") +
            "\u2069"
        ),
        ...(change === 0 ? [m.same] : []),
        ...results.map(
          ({ label, values }) =>
            label + " \u2066" + values.join(" / ") + "\u2069"
        ),
        note,
      ].join("\n")
    : ""
  function field(key: Field) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + key}>{m[key]}</Label>
        <div className="flex min-w-0 items-center gap-2">
          <Input
            id={id + key}
            dir="ltr"
            inputMode="decimal"
            value={input[key]}
            className="h-11 min-w-0"
            onChange={(e) => set({ ...input, [key]: e.target.value })}
            aria-invalid={!!error}
            aria-describedby={
              [
                key !== "current" && id + key + "-unit",
                error && id + key + "-error",
              ]
                .filter(Boolean)
                .join(" ") || undefined
            }
          />
          {key === "current" ? (
            <select
              aria-label={m.unit}
              dir="ltr"
              className="h-11 w-20 shrink-0 rounded-lg border border-input bg-background px-2 text-sm dark:scheme-dark"
              value={unit}
              onChange={(e) => setUnit(e.target.value as Unit)}
            >
              {Object.keys(meters).map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          ) : (
            <span
              id={id + key + "-unit"}
              dir="ltr"
              className="w-20 shrink-0 text-center text-sm"
            >
              MHz
            </span>
          )}
        </div>
        {error && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + key + "-error"}
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span dir="ltr" className="font-mono text-sm text-muted-foreground">
            {retune ? "L × f₁ / f₂" : "468 / MHz → ft"}
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className={action}
            onClick={() => {
              if (empty) {
                const target = (7.2).toLocaleString(lang)
                if (retune) {
                  set({
                    target,
                    measured: (7.1).toLocaleString(lang),
                    current: "10",
                  })
                  setUnit("m")
                } else set({ ...input, target })
              } else set(blank)
              document.getElementById(id + "target")?.focus()
            }}
          >
            {empty ? (
              <BookOpen aria-hidden="true" />
            ) : (
              <Eraser aria-hidden="true" />
            )}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {field("target")}
        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            className="size-4 shrink-0 accent-primary"
            checked={retune}
            onChange={(e) => tune(e.target.checked)}
          />
          {m.retune}
        </label>
        {retune && (
          <>
            {field("measured")}
            {field("current")}
          </>
        )}
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <Dipole />
        <div role="status" className="grid min-w-0 gap-3">
          {change === 0 && <p className="font-medium">{m.same}</p>}
          {leg ? (
            <dl className="grid min-w-0 divide-y">
              {results.map(({ label, values }, i) => (
                <div
                  key={label}
                  className="grid gap-1 py-3 first:pt-0 last:pb-0"
                >
                  <dt className="text-sm font-medium">{label}</dt>
                  <dd
                    className={
                      "flex flex-wrap items-baseline gap-x-3 tabular-nums " +
                      (i === 0
                        ? "text-2xl font-semibold"
                        : "text-lg font-medium")
                    }
                  >
                    <bdi dir="ltr">{values[0]}</bdi>
                    <span
                      dir="ltr"
                      className="text-base font-normal text-muted-foreground"
                    >
                      {values[1]}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            !Object.keys(errors).length && (
              <p className="text-sm text-muted-foreground">
                {retune ? m.incomplete : m.prompt}
              </p>
            )
          )}
        </div>
        {leg && <p className="text-sm text-muted-foreground">{note}</p>}
        <ToolCopyButton
          key={copy}
          value={copy}
          className={action + " justify-self-start"}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
