import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate, maxCount, type Inputs } from "./churn"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = { start: "500", lost: "25", end: "540", added: "65" }
const empty = { start: "", lost: "", end: "", added: "" }
const metrics = ["churn", "retention", "lost", "kept"] as const
const action = "min-h-10 h-auto min-w-0 whitespace-normal"

export default function CustomerChurnCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [selected, setSelected] = useState<"direct" | "balance">("direct")
  const balance = selected === "balance"
  const [inputs, setInputs] = useState(empty)
  const filled = Object.values(inputs).some(Boolean)
  const { errors, result } = calculate(inputs, balance, lang)
  const copy = result
    ? metrics.map((key) => m[key] + ": " + result[key]).join("\n")
    : ""
  function field(key: keyof Inputs) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label className="leading-snug" htmlFor={id + key}>
          {m[key]}
        </Label>
        <Input
          id={id + key}
          dir="ltr"
          autoComplete="off"
          className="h-11 md:text-base"
          inputMode="numeric"
          value={inputs[key]}
          aria-invalid={!!error}
          aria-describedby={
            error
              ? id + key + "Error"
              : key === "start"
                ? undefined
                : id + "Hint"
          }
          onChange={(e) => setInputs({ ...inputs, [key]: e.target.value })}
        />
        {error && (
          <p
            role="alert"
            id={id + key + "Error"}
            className="text-sm text-destructive"
          >
            {error === "invalid"
              ? m.invalid
                  .replace(
                    "{min}",
                    (key === "start" ? 1 : 0).toLocaleString(lang)
                  )
                  .replace("{max}", maxCount.toLocaleString(lang))
              : m[error]}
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
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          {(["direct", "balance"] as const).map((mode) => (
            <Button
              key={mode}
              aria-pressed={selected === mode}
              variant={selected === mode ? "default" : "ghost"}
              className={action}
              onClick={() => setSelected(mode)}
            >
              {m[mode]}
            </Button>
          ))}
        </div>
        {field("start")}
        {balance ? (
          <>
            {field("end")}
            {field("added")}
          </>
        ) : (
          field("lost")
        )}
        <p id={id + "Hint"} className="text-sm text-muted-foreground">
          {balance ? m.balanceHint : m.directHint}
        </p>
        <Button
          className={action + " justify-self-start"}
          variant="outline"
          onClick={() => setInputs(filled ? empty : example)}
        >
          {filled ? m.clear : m.example}
        </Button>
      </fieldset>
      <div className="grid min-w-0 gap-5 rounded-xl border bg-muted/30 p-5">
        <dl
          aria-live="polite"
          aria-atomic="true"
          className="grid min-w-0 gap-4 tabular-nums"
        >
          <div className="grid gap-1 border-b pb-4">
            <dt className="font-medium">{m.churn}</dt>
            <dd className="text-3xl font-semibold">
              <bdi>{result?.churn ?? "—"}</bdi>
            </dd>
          </div>
          {metrics.slice(1).map((key) => (
            <div
              key={key}
              className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
            >
              <dt className="text-sm text-muted-foreground">{m[key]}</dt>
              <dd className="font-medium">
                <bdi>{result?.[key] ?? "—"}</bdi>
              </dd>
            </div>
          ))}
        </dl>
        <ToolCopyButton
          key={copy}
          size="default"
          className={action}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </div>
    </div>
  )
}
