import { useCallback, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate, fields } from "./core/position"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = {
  capital: "10000",
  risk: "1",
  entry: "50",
  stop: "47",
}
const empty = { capital: "", risk: "", entry: "", stop: "" }
const details = ["value", "loss", "budget", "perShare"] as const
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function StockPositionSizeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const capital = useRef<HTMLInputElement>(null)
  const [inputs, setInputs] = useState(empty)
  const hydrate = useCallback((node: HTMLDivElement | null) => {
    if (!node) return
    const entered = { ...empty }
    for (const field of node.querySelectorAll("input")) {
      entered[field.name as keyof typeof empty] = field.value
    }
    if (Object.values(entered).some(Boolean)) setInputs(entered)
  }, [])
  const { errors, result, note } = calculate(inputs, lang)
  const copy = result
    ? (["shares", ...details] as const)
        .map((key) => {
          const value = result[key]
          const text =
            lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value
          return m[key] + ": " + text
        })
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div ref={hydrate} className="grid grid-cols-2 gap-x-3 gap-y-2">
          {fields.map((key) => {
            const error = errors.get(key)
            return (
              <div
                key={key}
                className="row-span-3 grid min-w-0 grid-rows-subgrid"
              >
                <Label
                  className="block self-end leading-snug"
                  htmlFor={id + key}
                >
                  {m[key]}
                </Label>
                <Input
                  id={id + key}
                  name={key}
                  ref={key === "capital" ? capital : undefined}
                  dir="ltr"
                  inputMode="decimal"
                  autoComplete="off"
                  required
                  className="h-11 tabular-nums md:text-base"

                  value={inputs[key]}
                  onChange={(e) =>
                    setInputs({ ...inputs, [key]: e.target.value })
                  }
                  aria-invalid={!!error}
                  aria-describedby={id + (error ? key + "Error" : "hint")}
                />
                {error && (
                  <p
                    role="alert"
                    className="text-sm text-destructive"
                    id={id + key + "Error"}
                  >
                    {m[error]}
                  </p>
                )}
              </div>
            )
          })}
        </div>
        <p className="text-sm text-muted-foreground" id={id + "hint"}>
          {m.hint}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => setInputs(example)}
          >
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            disabled={!Object.values(inputs).some(Boolean)}
            onClick={() => {
              setInputs(empty)
              capital.current?.focus()
            }}
          >
            {m.clear}
          </Button>
        </div>
      </div>
      <div className="grid min-w-0 content-center gap-4 rounded-xl border bg-muted/40 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.shares}</h2>
          {result && (
            <ToolCopyButton
              key={copy}
              className={action}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </div>
        <div className="@container grid min-w-0 gap-4 tabular-nums">
          <div role="status">
            <span className="sr-only">{m.shares} </span>
            <bdi
              dir="ltr"
              className={
                result && result.shares.length > 12
                  ? "text-[clamp(1rem,8cqi,1.875rem)] font-semibold tracking-tight"
                  : "text-3xl font-semibold tracking-tight sm:text-4xl"
              }
            >
              {result?.shares ?? "—"}
            </bdi>
            {note && <p className="mt-2 text-sm font-medium">{m[note]}</p>}
          </div>
          {result ? (
            <>
              <dl className="divide-y">
                {details.map((key) => (
                  <div
                    key={key}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2 text-sm"
                  >
                    <dt className="text-muted-foreground">{m[key]}</dt>
                    <dd
                      dir="ltr"
                      className={
                        key === "loss" ? "text-lg font-semibold" : "font-medium"
                      }
                    >
                      {result[key]}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm text-muted-foreground">{m.warning}</p>
            </>
          ) : (
            !errors.size && (
              <p className="text-sm text-muted-foreground">{m.empty}</p>
            )
          )}
        </div>
      </div>
    </div>
  )
}
