import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, type Inputs } from "./inventory"
import type english from "./messages/en.json"
export type Messages = typeof english
const empty = { daily: "", lead: "", buffer: "", position: "" }
const action = "h-auto min-h-10 whitespace-normal min-w-0"
export default function ReorderPointCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [inputs, setInputs] = useState<Inputs>(empty)
  const filled = Object.values(inputs).some(Boolean)
  const { errors, result } = calculate(inputs, lang)
  const rows = result
    ? [
        [m.demand, result.demand],
        [m.buffer, result.buffer],
        ...(result.position ? [[m.position, result.position]] : []),
        ...(result.above ? [[m.above, result.above]] : []),
      ]
    : []
  const reached = result?.position !== undefined && !result.above
  const copy = result
    ? [[m.point, result.point], ...rows]
        .map((row) => row.join(": "))
        .concat(reached ? [m.reached] : [])
        .join("\n")
    : ""
  function field(key: keyof Inputs) {
    const error = errors[key]
    const optional = key === "buffer" || key === "position"
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label className="block leading-snug" htmlFor={id + key}>
          {m[key]}
          {optional && (
            <span className="font-normal text-muted-foreground">
              {" "}
              ({m.optional})
            </span>
          )}
        </Label>
        <Input
          id={id + key}
          autoComplete="off"
          required={!optional}
          dir="ltr"
          className="h-11 md:text-base"
          inputMode={
            key === "position"
              ? "text"
              : key === "buffer"
                ? "numeric"
                : "decimal"
          }
          aria-invalid={!!error}
          aria-describedby={
            error
              ? id + key + "Error"
              : key === "position"
                ? id + "Position"
                : id + "Hint"
          }
          value={inputs[key]}
          onChange={(e) => setInputs({ ...inputs, [key]: e.target.value })}
        />
        <p
          aria-live="polite"
          className="text-sm text-destructive empty:sr-only"
          id={id + key + "Error"}
        >
          {error && m[error]}
        </p>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-3 rounded-xl border p-4 sm:p-5"
      >
        {field("daily")}
        {field("lead")}
        {field("buffer")}
        <p className="text-sm text-muted-foreground" id={id + "Hint"}>
          {m.hint}
        </p>
        {field("position")}
        <p className="text-sm text-muted-foreground" id={id + "Position"}>
          {m.positionHint}
        </p>
        <Button
          className={action + " justify-self-start"}
          variant="outline"
          onClick={() => {
            setInputs(
              filled
                ? empty
                : {
                    daily: (12.5).toLocaleString(lang),
                    lead: "5",
                    buffer: "20",
                    position: "90",
                  }
            )
            document.getElementById(id + "daily")?.focus()
          }}
        >
          {filled ? <Eraser /> : <BookOpen />}
          {filled ? m.clear : m.example}
        </Button>
      </fieldset>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/30 p-5">
        <div
          aria-live="polite"
          aria-atomic="true"
          className="grid min-w-0 gap-4 tabular-nums"
        >
          <h2 className="font-medium">{m.point}</h2>
          {result ? (
            <>
              <strong className="text-3xl">
                <bdi>{result.point}</bdi>
              </strong>
              <dl className="grid gap-3 border-t pt-4">
                {rows.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
                  >
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="font-medium">
                      <bdi>{value}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              {reached && <p className="font-medium">{m.reached}</p>}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          )}
        </div>
        {result && (
          <ToolCopyButton
            className={action}
            key={copy}
            value={copy}
            size="default"
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </div>
    </div>
  )
}
