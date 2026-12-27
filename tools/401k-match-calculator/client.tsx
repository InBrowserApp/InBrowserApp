import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  baseFields,
  secondFields,
  calculate,
  example,
  type Entries,
} from "./core/match"
import type english from "./messages/en.json"
export type Messages = typeof english

const cleared: Entries = {
  pay: "",
  rate: "",
  match: "",
  first: "",
  tiered: false,
  match2: "",
  next: "",
}
const rows = [
  "employer",
  "employee",
  "combined",
  "maximum",
  "unused",
  "threshold",
  "extra",
] as const
const panel = "grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const button = "h-auto min-h-10 max-w-full whitespace-normal"

export default function MatchCalculator({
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
  const [input, setInput] = useState(example)
  const fields = input.tiered ? [...baseFields, ...secondFields] : baseFields
  const blank = fields.every((k) => !input[k].trim())
  const { errors, result } = calculate(input, lang)
  const dollars = new Intl.NumberFormat(lang, {
    style: "currency",
    currency: "USD",
  })
  const percentage = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  const stats = result
    ? rows.map(
        (key) =>
          [
            m[key],
            (key === "threshold" ? percentage : dollars).format(result[key]),
          ] as const
      )
    : []
  const line = (label: string, value: string) =>
    label +
    " — " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const copy = result
    ? [
        m.results,
        ...fields.map((k) => line(m[k], input[k].trim())),
        ...stats.map(([label, value]) => line(label, value)),
        m.note,
      ].join("\n")
    : ""
  function field(k: keyof typeof errors) {
    const error = errors[k]
    return (
      <div
        key={k}
        className="row-span-3 grid min-w-0 grid-rows-subgrid gap-y-1.5"
      >
        <Label htmlFor={id + k} className="self-end leading-snug">
          {m[k]}
        </Label>
        <Input
          id={id + k}
          dir="ltr"
          ref={k === "pay" ? first : undefined}
          inputMode="decimal"
          autoComplete="off"
          className="h-11 tabular-nums md:text-base"
          aria-invalid={!!error}
          aria-describedby={error ? id + k + "error" : undefined}
          value={input[k]}
          onChange={(e) =>
            setInput({
              ...input,
              [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
        />
        {error && error !== "tooWide" && (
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
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel + " grid-cols-2 gap-x-3"}>
        <div className={bar + " col-span-full"}>
          <h2 className="font-medium">{m.details}</h2>
          <Button
            variant="ghost"
            size="sm"
            className={button}
            onClick={() => {
              setInput(blank ? example : cleared)
              first.current?.focus()
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        {field("pay")}
        {field("rate")}
        <p className="col-span-full text-sm text-muted-foreground">{m.basis}</p>
        <h2 className="col-span-full border-t pt-4 font-medium">{m.plan}</h2>
        {field("match")}
        {field("first")}
        <p className="col-span-full text-sm text-muted-foreground">{m.hint}</p>
        <label className="col-span-full flex cursor-pointer items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            className="size-4 shrink-0 accent-primary"
            checked={input.tiered}
            onChange={(e) => setInput({ ...input, tiered: e.target.checked })}
          />
          {m.tiered}
        </label>
        {input.tiered && secondFields.map(field)}
        {errors.next === "tooWide" && (
          <p
            role="alert"
            id={id + "nexterror"}
            className="col-span-full text-sm text-destructive"
          >
            {m.tooWide}
          </p>
        )}
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            disabled={!ready}
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        <p role="status" className="sr-only">
          {stats.length > 0 && line(...stats[0]!)}
        </p>
        {result ? (
          <dl className="divide-y tabular-nums">
            {stats.map(([label, value]) => (
              <div
                key={label}
                className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2 first:pt-0"
              >
                <dt className="text-sm">{label}</dt>
                <dd dir="ltr" className="font-semibold">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
