import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  example,
  parts,
  type Field,
  type Mode,
} from "./core/starter"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const rows = [...parts, "total"] as const

export default function SourdoughStarterCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [mode, setMode] = useState<Mode>("target")
  const [input, setInput] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { result, errors } = calculate(input, mode, lang)
  const rtl = lang === "ar" || lang === "he"
  function line(label: string, value: string) {
    return label + ": " + (rtl ? "\u2066" + value + "\u2069" : value)
  }
  const copy = result
    ? [
        line(m.ratio, result.ratio),
        ...rows.map((key) => line(m[key], result.weights[key])),
      ].join("\n")
    : ""

  function field(key: Field) {
    const error = errors.get(key)
    return (
      <div
        key={key}
        className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2"
      >
        <Label dir="auto" htmlFor={id + key} className="self-end leading-snug">
          {m[key]}
        </Label>
        <Input
          id={id + key}
          name={key}
          dir="ltr"
          inputMode="decimal"
          autoComplete="off"
          required={key !== "reserve"}
          placeholder={key === "reserve" ? "0" : undefined}
          className="h-11 tabular-nums md:text-base"
          value={input[key]}
          onChange={(e) => setInput({ ...input, [key]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={error ? id + error : undefined}
        />
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="flex flex-wrap gap-2">
          {(["target", "seed"] as const).map((key) => (
            <label
              key={key}
              className="flex min-h-11 flex-auto cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm has-checked:border-primary has-checked:bg-muted"
            >
              <input
                type="radio"
                name={id + "mode"}
                checked={mode === key}
                onChange={() => setMode(key)}
                className="shrink-0 accent-primary dark:scheme-dark"
              />
              {m[key]}
            </label>
          ))}
        </div>
        {mode === "target" ? (
          <>
            <div className="grid grid-cols-2 gap-3">
              {field("recipe")}
              {field("reserve")}
            </div>
            <p className="text-sm text-muted-foreground">{m.hint}</p>
          </>
        ) : (
          <div className="grid">{field("available")}</div>
        )}
        <fieldset className="grid min-w-0 gap-3 border-t pt-3">
          <legend className="float-start w-full text-sm font-medium">
            {m.ratio}
          </legend>
          <div className="flex flex-wrap gap-2" dir="ltr">
            {["1", "2", "3", "5"].map((n) => (
              <Button
                key={n}
                type="button"
                className="min-h-10 flex-auto px-2 tabular-nums"
                variant="outline"
                onClick={() =>
                  setInput({ ...input, starter: "1", flour: n, water: n })
                }
              >
                1:{n}:{n}
              </Button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3" dir="ltr">
            {parts.map(field)}
          </div>
        </fieldset>
        {Array.from(new Set(errors.values()), (error) => (
          <p
            key={error}
            id={id + error}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        ))}
        <Button
          variant="ghost"
          className="justify-self-start"
          onClick={() => {
            setMode("target")
            setInput(example)
          }}
        >
          <RotateCcw />
          {m.reset}
        </Button>
      </fieldset>
      <section className={panel} hidden={errors.size > 0}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.weigh}</span>
          {result && (
            <ToolCopyButton
              key={copy}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              disabled={!ready}
            />
          )}
        </div>
        <div role="status" className="grid gap-3">
          {result ? (
            <>
              <dl className="divide-y">
                {rows.map((key) => (
                  <div
                    key={key}
                    className="flex flex-wrap items-baseline justify-between gap-2 py-3"
                  >
                    <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                    <dd
                      dir="ltr"
                      className={
                        key === "total"
                          ? "text-2xl font-semibold tabular-nums"
                          : "text-xl font-medium tabular-nums"
                      }
                    >
                      {result.weights[key]}
                    </dd>
                  </div>
                ))}
              </dl>
              {result.rounded && (
                <p className="text-sm text-muted-foreground">{m.rounded}</p>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
      </section>
    </div>
  )
}
