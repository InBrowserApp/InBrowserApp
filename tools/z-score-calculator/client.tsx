import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  inputLimit,
  editable,
  exact,
  display,
  rank,
  modes,
  type Inputs,
  type Mode,
  type Field,
} from "./core/score"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
const empty: Inputs = { raw: "", z: "", percentile: "", mean: "", sd: "" }
const example: Inputs = { ...empty, raw: "85", mean: "70", sd: "10" }
const ticks = [-4, -3, -2, -1, 0, 1, 2, 3, 4]
const x = (z: number) => 180 + 40 * z
const curve = Array.from({ length: 161 }, (_, i) => {
  const z = i / 20 - 4
  return x(z) + "," + (108 - 98 * Math.exp((-z * z) / 2)).toFixed(2)
}).join(" ")
function Curve({ z, label }: { z: number; label: string }) {
  const clip = useId()
  const marker = x(Math.max(-4, Math.min(4, z)))
  return (
    <svg
      role="img"
      aria-label={label}
      direction="ltr"
      viewBox="0 0 360 140"
      className="w-full text-primary"
    >
      <defs>
        <clipPath id={clip}>
          <rect width={marker} height="108" />
        </clipPath>
      </defs>
      <polygon
        points={curve}
        clipPath={`url(#${clip})`}
        fill="currentColor"
        opacity=".17"
      />
      <polyline
        points={curve}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M20 108 H340 M180 10 V108"
        stroke="currentColor"
        opacity=".35"
        strokeDasharray="3 2"
      />
      {Math.abs(z) <= 4 ? (
        <path d={`M${marker} 6 V108`} stroke="currentColor" strokeWidth="2" />
      ) : (
        <path
          d={z < 0 ? "M18 96 L5 102 L18 108Z" : "M342 96 L355 102 L342 108Z"}
          fill="currentColor"
        />
      )}
      {ticks.map((t) => (
        <text
          key={t}
          x={x(t)}
          y="128"
          fontSize="13"
          textAnchor="middle"
          fill="currentColor"
        >
          {t}
        </text>
      ))}
    </svg>
  )
}

export default function ZScoreCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [mode, setMode] = useState<Mode>("raw")
  const [source, setSource] = useState<Mode>("raw")
  const [draft, setDraft] = useState(example)
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const fields: Field[] = [mode, "mean", "sd"]
  // Switching views must not feed a rounded result back into the calculation.
  const { errors, result: solved } = calculate(source, draft, lang)
  const input =
    mode !== source && solved
      ? { ...draft, [mode]: editable(solved, mode, lang) }
      : draft
  const result = input[mode] ? solved : null
  const blank = fields.every((k) => !input[k].trim())
  const values = result
    ? {
        z: source === "z" ? draft.z.trim() : display(result.z, lang),
        raw: source === "raw" ? draft.raw.trim() : exact(result.raw, lang),
        percentile:
          source === "percentile"
            ? draft.percentile.trim() + "%"
            : rank(result.percentile, lang),
      }
    : null
  const copy = values
    ? [
        ...modes.map((k) => m[k] + " · " + values[k]),
        m.mean + " · " + input.mean,
        m.sd + " · " + input.sd,
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel}>
        <div className={bar}>
          <h2 id={id} className="font-medium">
            {m.known}
          </h2>
          <Button
            className={action}
            variant="outline"
            onClick={() => {
              setDraft(blank ? example : empty)
              setSource(blank ? "raw" : mode)
              if (blank) setMode("raw")
              first.current?.focus()
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        <div
          role="group"
          aria-labelledby={id}
          className="flex flex-wrap gap-1 rounded-lg bg-muted p-1"
        >
          {modes.map((k) => (
            <Button
              key={k}
              className={action + " min-w-0 flex-auto px-2"}
              aria-pressed={mode === k}
              variant={mode === k ? "default" : "ghost"}
              onClick={() => setMode(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        {fields.map((k) => (
          <div key={k === mode ? "known" : k} className="grid min-w-0 gap-1.5">
            <label htmlFor={id + k} className="text-sm font-medium">
              {m[k]}{" "}
              <bdi dir="ltr">
                ({{ raw: "x", mean: "μ", sd: "σ", z: "z", percentile: "%" }[k]})
              </bdi>
            </label>
            <Input
              ref={k === mode ? first : undefined}
              id={id + k}
              dir="ltr"
              autoComplete="off"
              inputMode={k === "sd" || k === "percentile" ? "decimal" : "text"}
              maxLength={inputLimit}
              value={input[k]}
              onChange={(e) => {
                setSource(mode)
                setDraft({
                  ...empty,
                  mean: input.mean,
                  sd: input.sd,
                  [mode]: input[mode],
                  [k]: e.target.value,
                })
              }}
              aria-invalid={!!errors[k]}
              aria-describedby={errors[k] ? id + k + "-error" : undefined}
              className="h-11 tabular-nums md:text-base"
            />
            {errors[k] && (
              <p
                role="alert"
                id={id + k + "-error"}
                className="text-sm text-destructive"
              >
                {m[errors[k]]}
              </p>
            )}
          </div>
        ))}
      </section>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.result}</h2>
          <ToolCopyButton
            key={copy}
            className={action}
            disabled={!copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div aria-live="polite" aria-atomic="true">
          {values ? (
            <dl className="grid gap-2 tabular-nums">
              {(["z", "raw", "percentile"] as const).map((k) => (
                <div
                  key={k}
                  className={
                    bar +
                    (k === "z"
                      ? " rounded-lg bg-muted px-3 py-2 font-semibold"
                      : " px-3 text-sm")
                  }
                >
                  <dt>{m[k]}</dt>
                  <dd dir="ltr">{values[k]}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {result && (
          <div className="grid justify-items-center gap-2">
            <p dir="ltr" className="font-mono text-sm">
              {mode === "raw"
                ? "z = (x − μ) / σ"
                : mode === "z"
                  ? "x = μ + z × σ"
                  : "z = Φ⁻¹(p / 100)"}
            </p>
            <Curve z={result.z.toNumber()} label={m.curve} />
            <p className="text-sm text-muted-foreground">{m.note}</p>
          </div>
        )}
      </section>
    </div>
  )
}
