import { useId, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { RotateCcw } from "@workspace/ui/icons"

import { probability } from "./core/probability"
import type { Event } from "./core/probability"
import {
  describeEvent,
  events,
  examples,
  formatResult,
  kinds,
  makeDistribution,
  parameterFields,
  readField,
} from "./form"
import type { EventKind, Field, Form, Kind } from "./form"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages

export default function ProbabilityDistributionCalculator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [kind, setKind] = useState<Kind>("normal")
  const [forms, setForms] = useState(() => examples(lang))
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const form = forms[kind]
  const eventKind = form.event
  const between = eventKind === "between"
  const paramFields = parameterFields[kind]
  const boundFields: readonly Field[] = between ? ["lower", "upper"] : ["lower"]
  const fields = [...paramFields, ...boundFields]
  const values = new Map<Field, number>()
  const errors = new Map<Field, string>()
  for (const field of fields) {
    const result = readField(field, form.values[field] ?? "", kind, lang)
    if (result.value !== null) values.set(field, result.value)
    if (result.error) errors.set(field, messages[result.error])
  }
  const lower = values.get("lower")
  const upper = values.get("upper")
  const reversed = lower !== undefined && upper !== undefined && lower > upper
  const event: Event | null =
    values.size === fields.length && !reversed
      ? between
        ? { kind: "between", lower: lower!, upper: upper! }
        : { kind: eventKind, lower: lower! }
      : null
  const result = event
    ? probability(makeDistribution(kind, values), event)
    : null
  const validResult = result !== null && Number.isFinite(result)
  const selectClass =
    "h-11 min-w-0 rounded-md border border-input bg-background px-3 text-base text-foreground focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring/50 sm:text-sm"

  function updateForm(next: Form) {
    setForms((previous) => ({ ...previous, [kind]: next }))
  }

  function fieldInput(field: Field) {
    const key = id + "-" + field
    const error =
      field === "upper" && reversed
        ? messages.reversed
        : touched[field]
          ? errors.get(field)
          : undefined
    const hint = field === "success" ? messages.successHint : undefined
    return (
      <div
        key={field}
        className="row-span-3 grid min-w-0 grid-rows-subgrid gap-2"
      >
        <Label htmlFor={key} className="[overflow-wrap:anywhere]">
          {messages[field === "lower" && !between ? "value" : field]}
        </Label>
        <Input
          id={key}
          className="h-11 font-mono"
          inputMode={
            field === "trials"
              ? "numeric"
              : field === "mean" || field === "lower" || field === "upper"
                ? undefined
                : "decimal"
          }
          dir="ltr"
          value={form.values[field] ?? ""}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            error ? key + "-error" : hint ? key + "-hint" : undefined
          }
          onBlur={() =>
            setTouched((previous) => ({ ...previous, [field]: true }))
          }
          onChange={(event) => {
            const value = event.currentTarget.value
            setTouched((previous) => ({ ...previous, [field]: false }))
            updateForm({ ...form, values: { ...form.values, [field]: value } })
          }}
        />
        <div>
          {error && (
            <p id={key + "-error"} className="text-sm text-destructive">
              {error}
            </p>
          )}
          {hint && (
            <p id={key + "-hint"} className="text-sm text-muted-foreground">
              {hint}
            </p>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-5">
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-6">
        <div className="grid gap-2">
          <Label htmlFor={id + "-distribution"}>{messages.distribution}</Label>
          <select
            id={id + "-distribution"}
            className={selectClass}
            value={kind}
            onChange={(event) => {
              setKind(event.currentTarget.value as Kind)
              setTouched({})
            }}
          >
            {kinds.map((item) => (
              <option key={item} value={item}>
                {messages[item]}
              </option>
            ))}
          </select>
        </div>
        <div
          className={
            paramFields.length === 2
              ? "grid gap-x-3 gap-y-2 min-[360px]:grid-cols-2"
              : "grid gap-2"
          }
        >
          {paramFields.map(fieldInput)}
        </div>
        <div className="grid gap-2 border-t pt-4">
          <Label htmlFor={id + "-event"}>{messages.event}</Label>
          <select
            id={id + "-event"}
            className={selectClass}
            value={form.event}
            onChange={(event) => {
              setTouched({})
              updateForm({
                ...form,
                event: event.currentTarget.value as EventKind,
              })
            }}
          >
            {events
              .filter((item) => kind !== "normal" || item !== "exactly")
              .map((item) => (
                <option key={item} value={item}>
                  {messages[item]}
                </option>
              ))}
          </select>
        </div>
        <div
          className={
            between
              ? "grid gap-x-3 gap-y-2 min-[360px]:grid-cols-2"
              : "grid gap-2"
          }
        >
          {boundFields.map(fieldInput)}
        </div>
        {between && kind !== "normal" && (
          <p className="text-sm text-muted-foreground">{messages.inclusive}</p>
        )}
        <Button
          type="button"
          variant="outline"
          className="min-h-10 max-w-full justify-self-start whitespace-normal"
          onClick={() => {
            updateForm(examples(lang)[kind])
            setTouched({})
          }}
        >
          <RotateCcw data-icon="inline-start" aria-hidden="true" />
          {messages.example}
        </Button>
      </div>

      <section
        aria-labelledby={id + "-result"}
        className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h2 id={id + "-result"} className="font-medium">
            {messages.probability}
          </h2>
          {validResult && (
            <ToolCopyButton
              value={String(result)}
              copyLabel={messages.copy}
              copiedLabel={messages.copied}
              failedLabel={messages.copyFailed}
              className="min-h-10 max-w-full whitespace-normal"
            />
          )}
        </div>
        {validResult && event ? (
          <div className="grid min-w-0 gap-3" aria-live="polite">
            <p className="font-mono text-sm [overflow-wrap:anywhere] text-muted-foreground">
              <bdi dir="ltr">{describeEvent(event, lang)}</bdi>
            </p>
            <p className="font-heading text-3xl font-semibold [overflow-wrap:anywhere] tabular-nums sm:text-4xl">
              <bdi>{formatResult(result, lang, "decimal")}</bdi>
            </p>
            <dl className="flex flex-wrap items-baseline justify-between gap-2 border-t pt-3 text-sm">
              <dt className="text-muted-foreground">{messages.percentage}</dt>
              <dd className="font-medium [overflow-wrap:anywhere] tabular-nums">
                <bdi>{formatResult(result, lang, "percent")}</bdi>
              </dd>
            </dl>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            {result === null ? messages.empty : messages.numericalRange}
          </p>
        )}
      </section>
    </div>
  )
}
