import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate, example, type Field, type Period } from "./core/dscr"
import type english from "./messages/en.json"

export type Messages = typeof english
const button = "h-auto min-h-10 max-w-full whitespace-normal"
const rows = ["service", "cash", "minimum", "maximum"] as const

export default function DscrCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [period, setPeriod] = useState<Period>("monthly")
  const [input, setInput] = useState(() => example(lang))
  const { result, errors } = calculate(input, period, lang)
  const status = result?.met ? m.met : m.below
  const copy = result
    ? [
        ...(["income", "target", "ratio", ...rows] as const).map((key) => {
          const value = result[key]
          return (
            m[key] +
            " — " +
            (value === null
              ? m.none
              : lang === "ar" || lang === "he"
                ? "\u2066" + value + "\u2069"
                : value)
          )
        }),
        status,
      ].join("\n")
    : ""

  function field(k: Field) {
    const error = errors[k]
    return (
      <div className="grid min-w-0 gap-2">
        <Label className="leading-snug" htmlFor={id + k}>
          {m[k]}
        </Label>
        <div className="flex min-w-0 items-center gap-2">
          <Input
            id={id + k}
            dir="ltr"
            inputMode={k === "income" ? "text" : "decimal"}
            autoComplete="off"
            className="h-11 min-w-0 flex-1 tabular-nums md:text-base"
            value={input[k]}
            onChange={(e) => setInput({ ...input, [k]: e.target.value })}
            aria-invalid={!!error}
            aria-describedby={id + k + (error ? "error" : "hint")}
          />
          {k === "target" && <span aria-hidden="true">×</span>}
        </div>
        {error && (
          <p
            role="alert"
            id={id + k + "error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.property}</h2>
          <Button
            variant="ghost"
            size="sm"
            className={button}
            onClick={() => {
              setPeriod("monthly")
              setInput(example(lang))
            }}
          >
            {m.reset}
          </Button>
        </div>
        <div className="grid gap-2">
          {field("income")}
          <p id={id + "incomehint"} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
        </div>
        <div className="grid gap-2">
          {field("debt")}
          <div
            role="group"
            aria-label={m.debt}
            className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1"
          >
            {(["monthly", "annual"] as const).map((p) => (
              <Button
                key={p}
                id={p === period ? id + "debthint" : undefined}
                size="sm"
                className={button}
                variant={p === period ? "default" : "ghost"}
                aria-pressed={p === period}
                onClick={() => setPeriod(p)}
              >
                {m[p]}
              </Button>
            ))}
          </div>
        </div>
        <div className="grid gap-2">
          {field("target")}
          <p id={id + "targethint"} className="text-sm text-muted-foreground">
            {m.example}
          </p>
        </div>
      </fieldset>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/30 p-4 sm:p-5">
        <div className="grid gap-2" role="status">
          <h2 className="font-medium">{m.ratio}</h2>
          {result ? (
            <>
              <bdi
                dir="ltr"
                className="max-w-full justify-self-start text-3xl font-semibold tabular-nums sm:text-4xl"
              >
                {result.ratio}
              </bdi>
              <p className="text-sm">
                {status} · <bdi dir="ltr">{result.target}</bdi>
              </p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {result && (
          <>
            <dl className="grid gap-4 tabular-nums">
              {rows.map((key) => (
                <div
                  key={key}
                  className="grid gap-1 border-t pt-3 lg:flex lg:flex-wrap lg:items-center lg:justify-between lg:gap-2"
                >
                  <dt>{m[key]}</dt>
                  <dd className="text-lg font-semibold">
                    {result[key] === null ? (
                      m.none
                    ) : (
                      <bdi dir="ltr">{result[key]}</bdi>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <ToolCopyButton
              key={copy}
              value={copy}
              variant="default"
              size="default"
              className={button + " justify-self-start"}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
            <p className="text-sm text-muted-foreground">{m.note}</p>
          </>
        )}
      </div>
    </div>
  )
}
