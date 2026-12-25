import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate, type Inputs } from "./roas"
import type english from "./messages/en.json"
export type Messages = typeof english

const example = { revenue: "4000", spend: "1000", margin: "40" }
const empty = { revenue: "", spend: "", margin: "" }
const details = ["threshold", "required", "remaining"] as const
const action = "h-auto min-h-10 whitespace-normal"

export default function RoasCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [inputs, setInputs] = useState(empty)
  const { errors, result } = calculate(inputs, lang)
  const extra = result?.details
  const copy = result
    ? [
        `${m.roas}: ${result.multiple} (${result.percent})`,
        ...(extra ? details.map((key) => m[key] + ": " + extra[key]) : []),
      ].join("\n")
    : ""
  function field(key: keyof Inputs) {
    const fieldId = id + key
    const hint = id + (key === "margin" ? "marginHint" : "hint")
    return (
      <div className="grid min-w-0 gap-2">
        <Label className="block leading-snug" htmlFor={fieldId}>
          {m[key]}{" "}
          {key === "margin" && (
            <span className="text-muted-foreground">({m.optional})</span>
          )}
        </Label>
        <Input
          id={fieldId}
          dir="ltr"
          autoComplete="off"
          className="h-11 md:text-base"
          inputMode="decimal"
          value={inputs[key]}
          aria-invalid={!!errors[key]}
          aria-describedby={errors[key] ? fieldId + "error" : hint}
          onChange={(e) => setInputs({ ...inputs, [key]: e.target.value })}
        />
        {errors[key] && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={fieldId + "error"}
          >
            {m[`${key}Error`]}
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
        <div className="grid gap-x-3 gap-y-4 min-[400px]:grid-cols-2 min-[400px]:gap-y-2 min-[400px]:[&>div]:row-span-3 min-[400px]:[&>div]:grid-rows-subgrid">
          {field("revenue")}
          {field("spend")}
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <div className="grid gap-2 border-t pt-4">
          {field("margin")}
          <p id={id + "marginHint"} className="text-sm text-muted-foreground">
            {m.marginHint}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => setInputs(example)}
          >
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            disabled={!Object.values(inputs).some(Boolean)}
            onClick={() => setInputs(empty)}
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <div className="grid min-w-0 gap-5 rounded-xl border bg-muted/30 p-5">
        <div className="grid min-w-0 gap-4 tabular-nums" role="status">
          <h2 className="font-medium">{m.roas}</h2>
          {result ? (
            <>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <strong dir="ltr" className="text-3xl">
                  {result.multiple}
                </strong>
                <bdi dir="ltr" className="text-xl text-muted-foreground">
                  {result.percent}
                </bdi>
              </div>
              {extra ? (
                <dl className="grid gap-3">
                  {details.map((k) => (
                    <div
                      key={k}
                      className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t pt-3"
                    >
                      <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                      <dd dir="ltr" className="text-lg font-medium">
                        {extra[k]}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                !errors.margin && (
                  <p className="text-sm text-muted-foreground">{m.more}</p>
                )
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          )}
        </div>
        {result && (
          <ToolCopyButton
            className={action + " max-w-full justify-self-start"}
            variant="default"
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </div>
    </div>
  )
}
