import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  directions,
  factors,
  format,
  type Field,
  type Motion,
  type Values,
} from "./core/doppler"
import type english from "./messages/en.json"

export type Messages = typeof english
const example: Values = {
  frequency: "1000",
  sound: "343",
  source: "30",
  observer: "0",
}
const initial: Motion = {
  source: { unit: "m/s", away: false },
  observer: { unit: "m/s", away: false },
}
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base md:text-sm dark:scheme-dark"
export default function DopplerCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const [motion, setMotion] = useState(initial)
  const { errors, result } = calculate(input, motion, lang)
  const rows = result
    ? ([
        ["observed", format(result.observed, lang, false) + " Hz"],
        ["shift", format(result.shift, lang, true) + " Hz"],
        ["change", format(result.change, lang, true) + "%"],
      ] as const)
    : []
  const copy = rows
    .map(
      ([k, value]) =>
        m[k] +
        " · " +
        (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    )
    .join("\n")
  function field(key: Field) {
    const actor = key === "source" || key === "observer" ? key : null
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + key}>
          {m[key]}
          <span className="sr-only">
            {" "}
            ({actor ? motion[actor].unit : key === "frequency" ? "Hz" : "m/s"})
          </span>
        </Label>
        <div className="flex min-w-0 items-center gap-2">
          <Input
            id={id + key}
            className="h-11 min-w-0 tabular-nums md:text-base"
            dir="ltr"
            autoComplete="off"
            inputMode="decimal"
            value={input[key]}
            onChange={(e) =>
              setInput({
                ...input,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
            aria-invalid={!!error}
            aria-describedby={error ? id + key + "error" : undefined}
          />
          {actor ? (
            <select
              className={select + " w-24 shrink-0"}
              dir="ltr"
              aria-label={m.unit.replace("{field}", m[actor])}
              value={motion[actor].unit}
              onChange={(e) =>
                setMotion({
                  ...motion,
                  [actor]: { ...motion[actor], unit: e.target.value },
                })
              }
            >
              {Object.keys(factors).map((unit) => (
                <option key={unit}>{unit}</option>
              ))}
            </select>
          ) : (
            <bdi dir="ltr" className="w-24 shrink-0 px-3 text-sm">
              {key === "frequency" ? "Hz" : "m/s"}
            </bdi>
          )}
        </div>
        {actor && (
          <select
            className={select}
            aria-label={
              actor === "source" ? m.sourceDirection : m.observerDirection
            }
            value={Number(motion[actor].away)}
            onChange={(e) =>
              setMotion({
                ...motion,
                [actor]: { ...motion[actor], away: e.target.value === "1" },
              })
            }
          >
            {directions[actor].map((k, i) => (
              <option key={k} value={i}>
                {m[k]}
              </option>
            ))}
          </select>
        )}
        {error && (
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
        {field("frequency")}
        {field("sound")}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {field("source")}
        {field("observer")}
        <Button
          type="button"
          size="sm"
          variant="ghost"
          className={action + " justify-self-start"}
          onClick={() => {
            setInput(example)
            setMotion(initial)
          }}
        >
          <RotateCcw aria-hidden="true" />
          {m.reset}
        </Button>
      </fieldset>
      <section className={panel + " bg-muted/30 tabular-nums"}>
        <div role="status" className="grid min-w-0 gap-2">
          <h2 className="font-medium">{m.observed}</h2>
          {rows.length ? (
            <bdi
              className="justify-self-start text-2xl font-semibold sm:text-3xl"
              dir="ltr"
            >
              {rows[0]![1]}
            </bdi>
          ) : (
            !Object.keys(errors).length && (
              <p className="text-sm text-muted-foreground">{m.prompt}</p>
            )
          )}
        </div>
        {rows.length > 0 && (
          <dl>
            {rows.slice(1).map(([key, value]) => (
              <div
                key={key}
                className="flex flex-wrap justify-between gap-2 border-t py-3"
              >
                <dt className="text-muted-foreground">{m[key]}</dt>
                <dd className="font-medium">
                  <bdi dir="ltr">{value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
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
