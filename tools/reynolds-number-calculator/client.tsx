import { useState, useId, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  activeFields,
  calculate,
  defaults,
  example,
  fluids,
  units,
  type Fluid,
  type Field,
} from "./core/rey"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const selectClass =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
export default function ReynoldsNumberCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [geometry, setGeometry] = useState<"pipe" | "general">("pipe")
  const pipe = geometry === "pipe"
  const [fluid, setFluid] = useState<Fluid>("water")
  const [input, setInput] = useState(example)
  const [selected, setSelected] = useState(defaults)
  const { invalid, result } = calculate(input, selected, fluid, lang)
  const formula = fluid === "dynamic" ? "Re = ρvL / μ" : "Re = vL / ν"
  const label = (k: Field) =>
    pipe && k === "length" ? m.diameter : pipe && k === "speed" ? m.mean : m[k]
  const iso = (v: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + v + "\u2069" : v
  const fields = activeFields(fluid)
  const re = result ? (pipe ? result.pipePrefix : "") + result.re : "—"
  const copy = result
    ? [
        m[geometry],
        ...fields.map(
          (k) => label(k) + " · " + iso(input[k].trim() + " " + selected[k])
        ),
        ...(fluid === "water" || fluid === "air" ? [m[fluid]] : []),
        ...(fluid === "kinematic" && selected.kinematic === "cSt"
          ? []
          : [m.kinematic + " · " + iso(result.nu)]),
        iso(formula),
        m.re + " · " + iso(re),
        ...(pipe ? [m.regime + " · " + m[result.regime]] : []),
      ].join("\n")
    : ""
  function field(k: Field) {
    const error = invalid.includes(k)
    return (
      <div className="grid min-w-0 gap-1.5" key={k}>
        <Label htmlFor={id + k} className="leading-snug">
          {label(k)}
        </Label>
        <div className="flex min-w-0 gap-2">
          <Input
            id={id + k}
            dir="ltr"
            className="h-11 min-w-0 flex-1 tabular-nums md:text-base"
            autoComplete="off"
            inputMode="decimal"
            value={input[k]}
            aria-invalid={error}
            aria-describedby={
              id + k + "unit" + (error ? " " + id + k + "error" : "")
            }
            onChange={(e) =>
              setInput({
                ...input,
                [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
          />
          <span id={id + k + "unit"} hidden>
            {selected[k]}
          </span>
          <select
            className={selectClass + " w-28 shrink-0"}
            dir="ltr"
            aria-label={m.unit.replace("{field}", label(k))}
            value={selected[k]}
            onChange={(e) => setSelected({ ...selected, [k]: e.target.value })}
          >
            {Object.keys(units[k]).map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
        </div>
        {error && (
          <p
            id={id + k + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {k === "speed" ? m.nonnegative : m.positive}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div
          role="group"
          aria-label={m.geometry}
          className="flex flex-wrap gap-2"
        >
          {(["pipe", "general"] as const).map((k) => (
            <Button
              key={k}
              size="sm"
              className={action}
              variant={geometry === k ? "default" : "outline"}
              aria-pressed={geometry === k}
              onClick={() => setGeometry(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        {field("speed")}
        {field("length")}
        <div className="grid min-w-0 gap-1.5">
          <Label htmlFor={id + "fluid"}>{m.fluid}</Label>
          <select
            className={selectClass}
            id={id + "fluid"}
            value={fluid}
            onChange={(e) => setFluid(e.target.value as Fluid)}
          >
            {fluids.map((f) => (
              <option key={f} value={f}>
                {m[f]}
              </option>
            ))}
          </select>
        </div>
        {fields.slice(2).map(field)}
        <Button
          className={action + " justify-self-start"}
          size="sm"
          variant="ghost"
          onClick={() => {
            setInput(example)
            setSelected(defaults)
            setFluid("water")
            setGeometry("pipe")
          }}
        >
          {m.reset}
        </Button>
      </fieldset>
      <section className={panel + " bg-muted/30 tabular-nums"}>
        <div className="grid gap-1" role="status" aria-atomic="true">
          <h2 className="text-sm font-medium">{m.re}</h2>
          <p className="justify-self-start text-3xl font-semibold" dir="ltr">
            {re}
          </p>
          {pipe && result && (
            <p className="text-sm">
              {m.regime} · <strong>{m[result.regime]}</strong>
            </p>
          )}
        </div>
        {result ? (
          <div className="grid gap-3 border-t pt-4 text-sm">
            <div className="flex flex-wrap justify-between gap-2">
              <span className="text-muted-foreground">{m.kinematic}</span>
              <bdi dir="ltr">{result.nu}</bdi>
            </div>
            <bdi dir="ltr" className="justify-self-start font-mono">
              {formula}
            </bdi>
            <p className="text-muted-foreground">{pipe ? m.guide : m.other}</p>
          </div>
        ) : (
          !invalid.length && (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          )
        )}
        <ToolCopyButton
          key={copy}
          value={copy}
          className={action + " justify-self-start"}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
