/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { blank, calculate, type Field, type Mode } from "./core/capm"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const modes = ["market", "premium"] as const
const metrics = ["cost", "extra", "premium", "market"] as const
export default function CapmCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [mode, setMode] = useState<Mode>("market")
  const [input, setInput] = useState(blank)
  const [editing, setEditing] = useState<Field>()
  const { result, errors, other } = calculate(input, mode, lang, editing)
  const empty = [input.riskFree, input.beta, input[mode]].every(
    (v) => !v.trim()
  )
  const needsRate = !input[mode].trim() && !errors.length
  const format = new Intl.NumberFormat(lang, {
    style: "percent",
    useGrouping: false,
    maximumSignificantDigits: 21,
  })
  const rows = metrics.map((key) => {
    const value = result?.[key]
    const text = value
      ? (value.sd() > 21 ? "≈ " : "") +
        format.format(value.div(100).toFixed() as `${number}`)
      : "—"
    return { key, text }
  })
  const copy = result
    ? rows
        .map(
          ({ key, text }) =>
            m[key] +
            "\t" +
            (lang === "he" || lang === "ar" ? "\u2066" + text + "\u2069" : text)
        )
        .join("\n")
    : ""
  function switchMode(next: Mode) {
    if (other) {
      const value = new Intl.NumberFormat(lang, {
        useGrouping: false,
        maximumFractionDigits: 16,
      })
        .format(other.toFixed() as `${number}`)
        .replace(/\p{Bidi_Control}/gu, "")
      // Never replace a precise assumption with a rounded conversion.
      if (value.length <= 16) setInput({ ...input, [mode]: "", [next]: value })
    }
    setMode(next)
  }
  function reset(next: typeof blank) {
    setInput(next)
    document.getElementById(id + "riskFree")?.focus()
  }
  function field(key: Field) {
    const error = errors.includes(key)
    return (
      <div className="grid min-w-0 content-start gap-2" key={key}>
        <label className="text-sm font-medium" htmlFor={id + key}>
          {m[key]}
          {key === mode && " (%)"}
        </label>
        <Input
          id={id + key}
          autoComplete="off"
          required
          dir="ltr"
          className="h-11 tabular-nums md:text-base"
          onFocus={() => setEditing(key)}
          onBlur={() => setEditing(undefined)}
          value={input[key]}
          onChange={(e) => {
            const value = e.target.value.replace(/\p{Bidi_Control}/gu, "")
            // Only one market assumption can be active or saved as a draft.
            const next = { ...input, [key]: value }
            if (key === mode)
              next[mode === "market" ? "premium" : "market"] = ""
            setInput(next)
          }}
          aria-invalid={error}
          aria-describedby={
            error
              ? id + key + "error"
              : key === mode && needsRate
                ? id + "tip"
                : undefined
          }
        />
        {error && (
          <p
            id={id + key + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {field("riskFree")}
        {field("beta")}
        <fieldset className="min-w-0">
          <legend className="sr-only">{m.mode}</legend>
          <div className="flex flex-wrap gap-x-4">
            {modes.map((key) => (
              <label
                key={key}
                className="flex min-h-10 items-center gap-2 text-sm"
              >
                <input
                  type="radio"
                  className="size-4 shrink-0 accent-primary"
                  name={id}
                  checked={mode === key}
                  onChange={() => switchMode(key)}
                />
                {m[key]}
              </label>
            ))}
          </div>
        </fieldset>
        {field(mode)}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            disabled={!empty}
            onClick={() =>
              reset({
                ...blank,
                riskFree: "4",
                beta: new Intl.NumberFormat(lang).format(1.2),
                [mode]: mode === "market" ? "9" : "5",
              })
            }
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            disabled={empty}
            onClick={() => reset(blank)}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <dl className="grid min-w-0 gap-3 tabular-nums">
          {rows.map(({ key, text }) => (
            <div
              key={key}
              aria-live={key === "cost" ? "polite" : undefined}
              aria-atomic="true"
              className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
            >
              <dt className="text-sm font-medium">{m[key]}</dt>
              <dd
                className={
                  key === "cost"
                    ? "text-2xl font-semibold"
                    : "text-lg font-medium"
                }
              >
                <bdi
                  dir="ltr"
                  className={
                    text.length > 16
                      ? "block text-base tracking-tight break-all"
                      : undefined
                  }
                >
                  {text}
                </bdi>
              </dd>
            </div>
          ))}
        </dl>
        {!result && !errors.length && (
          <p className="text-sm text-muted-foreground" id={id + "tip"}>
            {needsRate ? m[`${mode}Hint`] : m.empty}
          </p>
        )}
        <ToolCopyButton
          key={copy}
          className={action + " justify-self-start"}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
