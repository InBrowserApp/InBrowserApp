import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import { calculate, example } from "./core/spl"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const units = {
  sensitivity: "dB",
  impedance: "Ω",
  power: "W",
  target: "dB SPL",
}
export default function SpeakerSPLCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const { result, invalid } = calculate(input, lang)
  function db(n: number) {
    return (Math.abs(n) < 0.005 ? 0 : n).toLocaleString(lang, {
      maximumFractionDigits: 2,
    })
  }
  const rows: [keyof Messages, string][] = []
  const conditions: [keyof Messages, string][] = []
  if (result) {
    conditions.push(["distance", input.distance.trim() + " " + input.unit])
    if (result.level !== undefined) {
      conditions.push(["power", input.power.trim() + " W"])
      rows.push(["level", db(result.level) + " dB SPL"])
    }
    if (result.required !== undefined) {
      conditions.push(["target", input.target.trim() + " dB SPL"])
      const watts = result.required.toLocaleString(lang, {
        maximumSignificantDigits: 4,
        notation:
          result.required < 0.0001 || result.required >= 1e8
            ? "scientific"
            : "standard",
      })
      rows.push(["required", watts + " W"])
    }
    rows.push(
      ["change", db(result.change) + " dB"],
      ["normalized", db(result.normalized) + " dB"]
    )
  }
  const copy = [...conditions, ...rows]
    .map(
      ([key, value]) =>
        m[key] +
        " · " +
        (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    )
    .join("\n")
  function field(key: "distance" | keyof typeof units) {
    const select =
      key === "distance" ? "unit" : key === "sensitivity" ? "reference" : null
    const errorId = id + key + "Error"
    return (
      <div className="grid min-w-0">
        <Label className="mb-2 block self-end leading-snug" htmlFor={id + key}>
          {m[key]}{" "}
          {key !== "distance" && (
            <bdi dir="ltr" className="whitespace-nowrap">
              ({units[key]})
            </bdi>
          )}
        </Label>
        <div className="flex gap-2">
          <Input
            className="h-11 min-w-0 tabular-nums md:text-base"
            required={key !== "power" && key !== "target"}
            name={key}
            id={id + key}
            autoComplete="off"
            dir="ltr"
            inputMode="decimal"
            value={input[key]}
            onChange={(e) =>
              setInput({
                ...input,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
            aria-invalid={invalid[key]}
            aria-describedby={invalid[key] ? errorId : undefined}
          />
          {select && (
            <select
              dir="ltr"
              className="h-11 shrink-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
              aria-label={m[select]}
              name={select}
              value={input[select]}
              onChange={(e) => setInput({ ...input, [select]: e.target.value })}
            >
              {select === "unit" ? (
                <>
                  <option>m</option>
                  <option>ft</option>
                </>
              ) : (
                <>
                  <option>1 W</option>
                  <option value="2.83 V">
                    {(2.83).toLocaleString(lang)} V
                  </option>
                </>
              )}
            </select>
          )}
        </div>
        {invalid[key] && (
          <p
            id={errorId}
            role="alert"
            className="mt-2 text-sm text-destructive"
          >
            {key === "sensitivity" || key === "target" ? m.range : m.positive}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {field("sensitivity")}
        {input.reference === "2.83 V" && field("impedance")}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {field("distance")}
        <div className="grid grid-cols-2 gap-x-3 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {field("power")}
          {field("target")}
        </div>
        <Button
          className="h-auto min-h-11 max-w-full justify-self-start whitespace-normal"
          variant="outline"
          onClick={() => setInput(example)}
        >
          <RotateCcw />
          {m.reset}
        </Button>
      </fieldset>
      <section
        className={panel}
        hidden={!result && Object.values(invalid).some(Boolean)}
      >
        <div className={bar}>
          <h2 className="font-medium">{m[rows[0]?.[0] ?? "level"]}</h2>
          {result && (
            <ToolCopyButton
              key={copy}
              disabled={!ready}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </div>
        <div role="status" className="tabular-nums">
          {rows[0] ? (
            <>
              <strong className="text-3xl font-semibold">
                <bdi dir="ltr">{rows[0][1]}</bdi>
              </strong>
              <dl className="mt-4 divide-y border-t">
                {rows.slice(1).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 py-2.5"
                  >
                    <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                    <dd dir="ltr" className="font-medium">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {result && <p className="text-sm text-muted-foreground">{m.note}</p>}
      </section>
    </div>
  )
}
