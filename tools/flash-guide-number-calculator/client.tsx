/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import type Decimal from "decimal.js"
import { calculate, example, defaults, type Field } from "./flash"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const initial = { ...defaults, outputUnit: defaults.distanceUnit }
export default function FlashGuideNumberCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, set] = useState(example)
  const [settings, change] = useState(initial)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { find, gnUnit } = settings
  const distanceUnit =
    find === "distance" ? settings.outputUnit : settings.distanceUnit
  const { errors, known, rows } = calculate(
    input,
    { find, gnUnit, distanceUnit },
    lang
  )
  function unit(key: "gnUnit" | "distanceUnit" | "outputUnit") {
    return (
      <select
        className="h-11 w-20 shrink-0 rounded-lg border border-input bg-background px-2 text-base focus-visible:ring-3 focus-visible:ring-ring/50 dark:scheme-dark"
        dir="ltr"
        aria-label={key === "gnUnit" ? m.gnUnit : m.distanceUnit}
        value={settings[key]}
        disabled={!ready}
        onChange={(e) => change({ ...settings, [key]: e.target.value })}
      >
        <option>m</option>
        <option>ft</option>
      </select>
    )
  }
  function field(key: Field) {
    const error = errors[key]
    const help = error
      ? m[error]
      : key === "gn"
        ? m.gnHint
        : key === "distance"
          ? m.distanceHint
          : ""
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="block leading-snug">
          {m[key]}
        </Label>
        <div
          dir={key === "aperture" ? "ltr" : undefined}
          className="flex items-center gap-2"
        >
          {key === "aperture" && (
            <span className="shrink-0 whitespace-nowrap">f/</span>
          )}
          <Input
            id={id + key}
            className="h-11 min-w-0 tabular-nums md:text-base"
            dir="ltr"
            autoComplete="off"
            inputMode="decimal"
            onFocus={(e) => e.currentTarget.select()}
            value={input[key]}
            onChange={(e) => set({ ...input, [key]: e.target.value })}
            aria-invalid={!!error}
            aria-describedby={help ? id + key + "help" : undefined}
          />
          {key === "gn" && unit("gnUnit")}
          {key === "distance" && unit("distanceUnit")}
        </div>
        {help && (
          <p
            role={error ? "alert" : undefined}
            id={id + key + "help"}
            className={
              error
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {help}
          </p>
        )}
      </div>
    )
  }
  const format = (n: Decimal) =>
    new Intl.NumberFormat(lang, {
      maximumFractionDigits: Math.max(2, 2 - n.e),
    }).format(n.toString() as `${number}`)
  const withUnit = (key: typeof find, v: string) =>
    key === "aperture" ? "f/" + v : v + " " + distanceUnit
  const headers = [m.power, m.adjusted, m[find]]
  const data = rows?.map(({ power, adjusted, value }) => [
    power,
    format(adjusted) + " " + gnUnit,
    withUnit(find, format(value)),
  ])
  const isolate = (v: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + v + "\u2069" : v
  const copy = data
    ? [
        m.gn + ": " + isolate(input.gn.trim() + " " + gnUnit),
        m.iso + ": " + isolate(input.iso.trim()),
        m[known] + ": " + isolate(withUnit(known, input[known].trim())),
        headers.join("\t"),
        ...data.map((row) => row.map(isolate).join("\t")),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {field("gn")}
        {field("iso")}
        <fieldset className="grid min-w-0 grid-cols-2 gap-2">
          <legend className="mb-2 text-sm font-medium">{m.find}</legend>
          {(["distance", "aperture"] as const).map((mode) => (
            <Button
              key={mode}
              variant={mode === find ? "default" : "outline"}
              aria-pressed={mode === find}
              className={action + " min-w-0"}
              onClick={() => change({ ...settings, find: mode })}
            >
              {m[mode]}
            </Button>
          ))}
        </fieldset>
        {field(known)}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              set(example)
              change(initial)
            }}
          >
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            disabled={!Object.values(input).some(Boolean)}
            onClick={() => set({ gn: "", iso: "", distance: "", aperture: "" })}
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-medium">{m.title}</h2>
          {find === "distance" && unit("outputUnit")}
        </div>
        {data ? (
          <>
            <table
              aria-label={m.title}
              className="w-full table-fixed text-sm tabular-nums"
            >
              <thead>
                <tr>
                  {headers.map((h, i) => (
                    <th
                      key={h}
                      scope="col"
                      className={
                        "pb-2 align-bottom font-medium text-muted-foreground " +
                        (i ? "text-end" : "text-start")
                      }
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map(([power, gn, value]) => (
                  <tr key={power} className="border-t">
                    <th className="py-2 text-start font-normal" scope="row">
                      <bdi dir="ltr">{power}</bdi>
                    </th>
                    <td className="text-end">
                      <bdi dir="ltr">{gn}</bdi>
                    </td>
                    <td className="text-end font-semibold">
                      <bdi dir="ltr">{value}</bdi>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ToolCopyButton
              key={copy}
              variant="default"
              className={action + " justify-self-start"}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{m.prompt}</p>
        )}
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
