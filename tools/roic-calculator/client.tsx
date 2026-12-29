import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { blank, calculate, example, inputLimit, type Field } from "./core/roic"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
const metrics = ["roic", "nopat", "average", "spread"] as const
export default function RoicCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [editing, setEditing] = useState<Field>()
  const [input, setInput] = useState(blank)
  const [direct, setDirect] = useState(false)
  const [known, setKnown] = useState(false)
  const profit: Field[] = direct ? ["nopat"] : ["ebit", "tax"]
  const capital: Field[] = known ? ["average"] : ["start", "end"]
  const visible: Field[] = [...profit, ...capital, "wacc"]
  const empty = Object.values(input).every((v) => !v.trim())
  const { result, crossing, errors } = calculate(input, direct, known, lang)
  const isolate = (s: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + s + "\u2069" : s
  const copy = result
    ? [
        ...metrics.flatMap((k) =>
          result[k] ? [m[k] + " · " + isolate(result[k])] : []
        ),
        ...(crossing ? [m.crossing] : []),
      ].join("\n")
    : ""
  function fill(values: typeof blank) {
    setInput(values)
    document.getElementById(id + (direct ? "nopat" : "ebit"))?.focus()
  }
  function field(key: Field) {
    const pending =
      editing === key && /^[+−－＋-]?[.,．，٫]?$/.test(input[key].trim())
    const error = pending ? undefined : errors[key]
    const shared =
      (key === "start" || key === "end") && errors.end === "positive"
    return (
      <div key={key} className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="self-end leading-snug">
          {m[key]}
        </Label>
        <Input
          id={id + key}
          required={key !== "wacc"}
          dir="ltr"
          inputMode={key === "tax" ? "decimal" : "text"}
          autoComplete="off"
          className="h-11 tabular-nums md:text-base"
          value={input[key]}
          onFocus={() => setEditing(key)}
          onBlur={() => setEditing(undefined)}
          onChange={(e) =>
            setInput({
              ...input,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
          aria-invalid={shared || !!error}
          aria-describedby={
            shared
              ? id + "balance-error"
              : error
                ? id + key + "error"
                : id + "hint"
          }
        />
        {error && !shared && (
          <p
            id={id + key + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {error === "tooLong"
              ? m.tooLong.replace("{limit}", String(inputLimit(key)))
              : m[error]}
          </p>
        )}
      </div>
    )
  }
  function fields(keys: Field[]) {
    if (keys.length === 1) return field(keys[0]!)
    return (
      <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
        {keys.map(field)}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.profit}</h2>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              className={action}
              disabled={visible.some((key) => input[key].trim())}
              onClick={() => {
                const next = { ...input }
                for (const key of visible) next[key] = example[key]
                fill(next)
              }}
            >
              <BookOpen />
              {m.example}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className={action}
              disabled={empty}
              onClick={() => fill(blank)}
            >
              <Eraser />
              {m.clear}
            </Button>
          </div>
        </div>
        <Label className="min-h-9 cursor-pointer justify-self-start leading-snug">
          <Checkbox
            checked={direct}
            onCheckedChange={(v) => setDirect(v === true)}
          />
          {m.direct}
        </Label>
        {fields(profit)}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <h2 className="border-t pt-4 font-medium">{m.capital}</h2>
        <Label className="min-h-9 cursor-pointer justify-self-start leading-snug">
          <Checkbox
            checked={known}
            onCheckedChange={(v) => setKnown(v === true)}
          />
          {m.known}
        </Label>
        {fields(capital)}
        {errors.end === "positive" && (
          <p
            role="alert"
            id={id + "balance-error"}
            className="text-sm text-destructive"
          >
            {m.positive}
          </p>
        )}
        {field("wacc")}
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div role="status" className="grid gap-3 tabular-nums">
          <dl className="grid gap-4">
            {metrics.map((k) =>
              k !== "spread" || result?.spread ? (
                <div
                  key={k}
                  className={
                    k === "roic"
                      ? "grid gap-1"
                      : "flex flex-wrap items-baseline justify-between gap-2 border-t pt-3"
                  }
                >
                  <dt className="font-medium">{m[k]}</dt>
                  <dd
                    dir="ltr"
                    className={
                      k === "roic"
                        ? "text-3xl font-semibold sm:text-4xl"
                        : "text-xl font-semibold"
                    }
                  >
                    {result?.[k] ?? "—"}
                  </dd>
                </div>
              ) : null
            )}
          </dl>
          {crossing && <p className="text-sm">{m.crossing}</p>}
          {!result && !Object.keys(errors).length && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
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
