import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, blank, example, type Field } from "./core/rent"
import type english from "./messages/en.json"

export type Messages = typeof english
export default function RentAffordabilityCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(blank)
  const netOnly = !input.gross.trim() && !!input.net.trim()
  const empty = Object.entries(blank).every(
    ([key, value]) => input[key as keyof typeof blank] === value
  )
  const { errors, result } = calculate(input, lang)
  const copy = result
    ? [
        m.limit + " — " + result.limit,
        ...result.rows.map(({ key, value }) => m[key] + " — " + value),
      ].join("\n")
    : ""
  function field(key: Field) {
    const error = errors[key]
    return (
      <div
        key={key}
        className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5"
      >
        <Label className="leading-snug hyphens-auto" htmlFor={id + key}>
          {m[key]}
        </Label>
        <Input
          id={id + key}
          ref={key === "gross" ? first : undefined}
          inputMode="decimal"
          required={key === "share" && !!input.gross.trim()}
          disabled={key === "share" && !input.gross.trim()}
          autoComplete="off"
          dir="ltr"
          className="h-11 tabular-nums md:text-base"
          value={key === "share" && netOnly ? "" : input[key]}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : undefined}
          onChange={(e) => setInput({ ...input, [key]: e.currentTarget.value })}
        />
        {error && (
          <p
            id={id + key + "error"}
            className="text-sm text-destructive"
            role="alert"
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
        className="@container grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.details}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-11 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid gap-3 @[310px]:grid-cols-2">
          {field("gross")}
          <div className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5">
            <Label
              htmlFor={id + "period"}
              className="leading-snug hyphens-auto"
            >
              {m.period}
            </Label>
            <select
              id={id + "period"}
              disabled={netOnly}
              value={input.period}
              className="h-11 min-w-0 rounded-md border border-input bg-background px-2 text-sm"
              onChange={(e) =>
                setInput({ ...input, period: e.currentTarget.value })
              }
            >
              <option value="monthly">{m.monthly}</option>
              <option value="annual">{m.annual}</option>
            </select>
          </div>
          {field("share")}
          {field("extras")}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <h3 className="border-t pt-4 font-medium">{m.check}</h3>
        <div className="grid gap-3 @[310px]:grid-cols-2">
          {field("net")}
          {field("other")}
        </div>
        {field("listing")}
      </fieldset>
      <section className="@container grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.limit}</h2>
          <ToolCopyButton
            value={copy}
            key={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-11 max-w-full whitespace-normal"
          />
        </div>
        <div className="grid min-w-0 gap-3">
          {result ? (
            <>
              <output
                aria-label={m.limit}
                dir="ltr"
                className="min-w-0 rounded-lg bg-muted px-3 py-4 text-center text-[min(1.875rem,7.5cqi)] font-semibold tabular-nums"
              >
                {result.limit}
              </output>
              <dl className="divide-y">
                {result.rows.map(({ key, value }) => {
                  const comparison =
                    key === "over" || key === "under" || key === "exact"
                  return (
                    <div
                      key={comparison ? "comparison" : key}
                      aria-live={comparison ? "polite" : undefined}
                      aria-atomic={comparison || undefined}
                      className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2.5"
                    >
                      <dt className="text-sm text-muted-foreground">
                        {m[key]}
                      </dt>
                      <dd
                        dir="ltr"
                        className="min-w-0 font-medium tabular-nums data-[negative=true]:text-destructive"
                        data-negative={key === "over" || key === "gap"}
                      >
                        {value}
                      </dd>
                    </div>
                  )
                })}
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {Object.keys(errors).length ? m.fix : m.empty}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
