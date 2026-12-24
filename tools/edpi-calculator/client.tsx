import { useId, useRef, useState, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, example, switchFormat, type Field } from "./core/edpi"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap justify-between items-center gap-2"

export default function EdpiCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const preset = {
    ...example,
    sensitivity: Number(example.sensitivity).toLocaleString(lang),
  }
  const [input, set] = useState(preset)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  const { edpi, match, errors, unavailable } = calculate(input, lang)
  const empty =
    !input.dpi.trim() && !input.sensitivity.trim() && !input.target.trim()
  function field(key: Field) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-1.5">
        <label className="text-sm font-medium" htmlFor={id + key}>
          {m[key]}
          {key === "sensitivity" && input.percent && " (%)"}
        </label>
        <Input
          ref={key === "dpi" ? first : undefined}
          dir="ltr"
          id={id + key}
          inputMode="decimal"
          autoComplete="off"
          className="h-11 tabular-nums md:text-base"
          value={input[key]}
          onChange={(e) =>
            set({
              ...input,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "err" : undefined}
        />
        {error && (
          <p
            role="alert"
            id={id + key + "err"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  function result(label: string, value: string, copy: string, suffix = "") {
    return (
      <div className="grid min-w-0 gap-2 rounded-lg bg-muted p-4">
        <div className={bar}>
          <h3 className="text-sm font-medium">{label}</h3>
          <ToolCopyButton
            key={value + suffix}
            value={value}
            disabled={!ready}
            className={button}
            copyLabel={copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <output
          aria-label={label}
          className="text-3xl font-semibold tabular-nums"
        >
          <bdi dir="ltr">
            {value}
            {suffix}
          </bdi>
        </output>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.settings}</h2>
          <Button
            variant="outline"
            className={button}
            onClick={() => {
              set(
                empty
                  ? preset
                  : { ...input, dpi: "", target: "", sensitivity: "" }
              )
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {field("dpi")}
        <div className="grid gap-1.5">
          <label className="text-sm font-medium" htmlFor={id + "format"}>
            {m.format}
          </label>
          <select
            id={id + "format"}
            className="h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
            value={input.percent ? "percent" : "number"}
            onChange={() => set(switchFormat(input, lang))}
          >
            <option value="number">{m.number}</option>
            <option value="percent">{m.percent} (%)</option>
          </select>
        </div>
        {field("sensitivity")}
        {field("target")}
      </fieldset>
      <section className={panel}>
        <h2 className="font-semibold">{m.results}</h2>
        {edpi ? (
          result("eDPI", edpi, m.copyEdpi)
        ) : !errors.dpi && !errors.sensitivity ? (
          <p className="rounded-lg bg-muted p-4 text-sm">{m.missing}</p>
        ) : null}
        {match && result(m.match, match, m.copyMatch, input.percent ? "%" : "")}
        {unavailable && (
          <p role="alert" className="text-sm text-destructive">
            {m.unavailable}
          </p>
        )}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </section>
    </div>
  )
}
