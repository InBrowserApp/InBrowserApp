import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  defaults,
  fields,
  gravity,
  units,
  type Field,
  type Body,
} from "./core/fall"
import type english from "./messages/en.json"
export type Messages = typeof english

const blank = { height: "", time: "", speed: "" }
const example = { height: "10", time: "2", speed: "14" }
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"

export default function FreeFallCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const answers = useRef<HTMLDListElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [known, setKnown] = useState<Field>("height")
  const [body, setBody] = useState<Body>("earth")
  const [draft, setDraft] = useState(blank)
  const [inputs, setInputs] = useState(defaults)
  const [outputs, setOutputs] = useState(defaults)
  const selected = { ...outputs, [known]: inputs[known] }
  const { result, error } = calculate(known, draft[known], selected, body, lang)
  const isolate = (s: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + s + "\u2069" : s
  const describe = (b: Body) =>
    m[b] +
    " · " +
    isolate(
      gravity[b].toLocaleString(lang, { maximumFractionDigits: 5 }) + " m/s²"
    )
  const unknown = fields.filter((k) => k !== known)
  const measurement = (key: Field, value: string) =>
    m[key] + " = " + isolate(value + " " + selected[key])
  const measurements = result
    ? unknown.map((key) => measurement(key, result[key])).join("\n")
    : ""
  const copy = measurements
    ? [
        describe(body),
        measurement(known, draft[known].trim()),
        measurements,
      ].join("\n")
    : ""
  function unit(k: Field) {
    const source = k === known
    return (
      <select
        disabled={!ready}
        dir="ltr"
        aria-label={m.unit.replace("{field}", m[k])}
        className={select + " shrink-0"}
        value={selected[k]}
        onChange={(e) => {
          const update = source ? setInputs : setOutputs
          const value = e.target.value
          update((prev) => ({ ...prev, [k]: value }))
        }}
      >
        {Object.keys(units[k]).map((u) => (
          <option key={u}>{u}</option>
        ))}
      </select>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className="grid min-w-0 gap-2">
          <Label htmlFor={id + "known"}>{m.known}</Label>
          <select
            id={id + "known"}
            className={select}
            value={known}
            onChange={(e) => setKnown(e.target.value as Field)}
          >
            {fields.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
        <div className="grid min-w-0 gap-2">
          <Label htmlFor={id}>{m[known]}</Label>
          <div className="flex gap-2">
            <Input
              ref={input}
              id={id}
              dir="ltr"
              required
              autoComplete="off"
              inputMode="decimal"
              className="h-11 min-w-0 flex-1 tabular-nums md:text-base"
              value={draft[known]}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  [known]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                })
              }
              aria-invalid={!!error}
              aria-describedby={id + "unit" + (error ? " " + id + "error" : "")}
            />
            <span hidden id={id + "unit"}>
              {selected[known]}
            </span>
            {unit(known)}
          </div>
          {error && (
            <p
              id={id + "error"}
              role="alert"
              className="text-sm text-destructive"
            >
              {m[error]}
            </p>
          )}
        </div>
        <div className="grid min-w-0 gap-2">
          <Label htmlFor={id + "body"}>{m.gravity}</Label>
          <select
            id={id + "body"}
            className={select}
            value={body}
            onChange={(e) => setBody(e.target.value as Body)}
          >
            {(["earth", "moon", "mars"] as const).map((b) => (
              <option key={b} value={b}>
                {describe(b)}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            disabled={!!draft[known].trim()}
            onClick={() => {
              setDraft({ ...draft, [known]: example[known] })
              setInputs({ ...inputs, [known]: defaults[known] })
              requestAnimationFrame(() => answers.current?.focus())
            }}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            disabled={!Object.values(draft).some(Boolean)}
            onClick={() => {
              setDraft(blank)
              input.current?.focus()
            }}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <span role="status" className="sr-only">
          {measurements}
        </span>
        <dl ref={answers} tabIndex={-1} className="grid min-w-0 gap-4">
          {unknown.map((k) => {
            const value = result?.[k]
            return (
              <div key={k} className="grid min-w-0 gap-1 border-b pb-4">
                <dt className="font-medium">{m[k]}</dt>
                <dd className="flex min-w-0 items-center justify-between gap-2">
                  <span
                    dir="ltr"
                    className={
                      (value?.length ?? 0) > 9
                        ? "text-lg font-semibold tabular-nums sm:text-2xl"
                        : "text-3xl font-semibold tabular-nums"
                    }
                  >
                    {value ?? "—"}
                  </span>
                  {unit(k)}
                </dd>
              </div>
            )
          })}
        </dl>
        <p className="text-sm text-muted-foreground">{m.model}</p>
        <ToolCopyButton
          key={copy}
          className={action + " justify-self-start"}
          variant="default"
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
