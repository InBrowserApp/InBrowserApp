import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  averages,
  balances,
  blank,
  calculate,
  example,
  type Field,
} from "./core/returns"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
const metrics = ["roe", "roa", "multiple", ...averages] as const

export default function ReturnsCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(blank)
  const [known, setKnown] = useState(false)
  const empty = Object.values(input).every((v) => !v.trim())
  const { result, notes, errors } = calculate(input, known, lang)
  const isolate = (s: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + s + "\u2069" : s
  const copy = result
    ? [
        ...metrics.flatMap((k) =>
          result[k] ? [m[k] + " · " + isolate(result[k])] : []
        ),
        ...notes.map((k) => m[k]),
      ].join("\n")
    : ""
  function field(key: Field) {
    const error = errors[key]
    return (
      <div key={key} className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="self-end leading-snug">
          {m[key]}
        </Label>
        <Input
          id={id + key}
          required={key === "income"}
          dir="ltr"
          inputMode={key.startsWith("assets") ? "decimal" : "text"}
          autoComplete="off"
          className="h-11 tabular-nums md:text-base"
          value={input[key]}
          onChange={(e) =>
            setInput({
              ...input,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
          aria-invalid={!!error}
          aria-describedby={
            error === "excess"
              ? id + "excess"
              : error
                ? id + key + "error"
                : id + "hint"
          }
        />
        {error && error !== "excess" && (
          <p
            id={id + key + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.period}</h2>
          <Button
            variant="outline"
            size="sm"
            className={action}
            onClick={() => {
              setInput(
                empty
                  ? known
                    ? {
                        ...blank,
                        income: example.income,
                        equity: "60000",
                        assets: "150000",
                      }
                    : example
                  : blank
              )
              document.getElementById(id + "income")?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {field("income")}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <Label className="min-h-9 cursor-pointer justify-self-start leading-snug">
          <Checkbox
            checked={known}
            onCheckedChange={(v) => setKnown(v === true)}
          />
          {m.known}
        </Label>
        {(known ? [averages] : balances).map((keys) => (
          <div
            key={keys[0]}
            className="grid grid-cols-2 gap-x-3 gap-y-1.5 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"
          >
            {keys.map(field)}
          </div>
        ))}
        {Object.values(errors).includes("excess") && (
          <p
            role="alert"
            id={id + "excess"}
            className="text-sm text-destructive"
          >
            {m.excess}
          </p>
        )}
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div className={bar}>
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copy}
            className={action}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status" className="grid gap-3 tabular-nums">
          <dl className="grid grid-cols-2 gap-3">
            {metrics.map((k) => {
              const main = k === "roe" || k === "roa"
              return (
                <div
                  key={k}
                  className={
                    main
                      ? "grid content-between gap-1 max-[400px]:col-span-2 max-[400px]:flex max-[400px]:flex-wrap max-[400px]:items-baseline max-[400px]:justify-between"
                      : "col-span-2 flex flex-wrap items-baseline justify-between gap-2 border-t pt-3"
                  }
                >
                  <dt className="text-sm font-medium">{m[k]}</dt>
                  <dd
                    dir="ltr"
                    className={
                      main
                        ? "justify-self-start text-2xl font-semibold sm:text-3xl"
                        : "text-lg font-semibold"
                    }
                  >
                    {result?.[k] ?? "—"}
                  </dd>
                </div>
              )
            })}
          </dl>
          {notes?.map((k) => (
            <p key={k} className="text-sm">
              {m[k]}
            </p>
          ))}
          {!result && !Object.keys(errors).length && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
      </section>
    </div>
  )
}
