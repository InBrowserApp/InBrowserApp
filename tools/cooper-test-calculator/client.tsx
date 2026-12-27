import { useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  example,
  changeMode,
  type Field,
  type Unit,
} from "./core/cooper"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const rows = ["total", "paceKm", "paceMi", "lapTime"] as const
export default function CooperTestCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(example)
  const { result, errors } = calculate(input, lang)
  function select(mode: Unit | "track") {
    setInput(changeMode(input, result?.meters, mode, lang))
  }
  const copy = result
    ? [
        m.test,
        ...(["estimate", ...rows] as const).map(
          (k) =>
            m[k] +
            " — " +
            (lang === "ar" || lang === "he"
              ? "\u2066" + result[k] + "\u2069"
              : result[k])
        ),
      ].join("\n")
    : ""
  function field(k: Field) {
    const error = errors[k]
    return (
      <div className="grid min-w-0 gap-2">
        <label className="text-sm font-medium" htmlFor={id + k}>
          {k === "distance" ? m.total : m[k]}
        </label>
        <div className="flex gap-2">
          <Input
            dir="ltr"
            id={id + k}
            className="h-11 min-w-0 md:text-base"
            inputMode={k === "laps" ? "numeric" : "decimal"}
            autoComplete="off"
            value={input[k]}
            onChange={(e) => setInput({ ...input, [k]: e.target.value })}
            aria-invalid={!!error}
            aria-describedby={error ? id + k + "error" : undefined}
            placeholder={k === "extra" ? "0" : undefined}
          />
          {k === "distance" && (
            <select
              dir="ltr"
              aria-label={m.unit}
              value={input.unit}
              className="h-11 w-20 shrink-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
              onChange={(e) => select(e.target.value as Unit)}
            >
              {["m", "km", "mi"].map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          )}
        </div>
        {error && (
          <p
            className="text-sm text-destructive"
            role="alert"
            id={id + k + "error"}
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.test}</h2>
          <Button
            variant="ghost"
            size="sm"
            className={action}
            onClick={() => setInput(example)}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          {(["distance", "track"] as const).map((k) => {
            const active = (k === "track") === input.track
            return (
              <Button
                key={k}
                variant={active ? "default" : "ghost"}
                aria-pressed={active}
                className="h-auto min-h-10 min-w-0 px-2 whitespace-normal"
                onClick={() => {
                  if (!active) select(k === "track" ? "track" : input.unit)
                }}
              >
                {m[k]}
              </Button>
            )
          })}
        </div>
        {input.track ? (
          <>
            {field("laps")}
            {field("extra")}
          </>
        ) : (
          field("distance")
        )}
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.estimate}</h2>
          <ToolCopyButton
            className={action}
            key={result?.meters}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <p aria-live="polite">
          {result ? (
            <bdi dir="ltr" className="text-2xl font-semibold tabular-nums">
              {result.estimate}
            </bdi>
          ) : (
            <span className="text-sm text-muted-foreground">
              {Object.keys(errors).length ? "—" : m.empty}
            </span>
          )}
        </p>
        {result && (
          <dl className="divide-y">
            {rows.map((k) => (
              <div
                key={k}
                className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2 first:pt-0 last:pb-0"
              >
                <dt className="text-sm">{m[k]}</dt>
                <dd className="ms-auto font-semibold tabular-nums">
                  <bdi dir="ltr">{result[k]}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        )}
      </section>
    </div>
  )
}
