import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ArrowLeftRight, RotateCcw } from "@workspace/ui/icons"
import { calculate, media } from "./core/refraction"
import Diagram from "./diagram"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const presets = Object.keys(media) as (keyof typeof media)[]

export default function SnellsLawCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const fmt = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 8,
  }).format
  const defaults = { n1: fmt(media.air), n2: fmt(media.glass), angle: fmt(30) }
  const [input, setInput] = useState(defaults)
  const calculation = calculate(input, lang)
  const { result, errors } = calculation
  // A displayed critical angle must round-trip within the grazing tolerance.
  const precise = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 15,
  }).format
  const angleText = (n: number) => (n > 89.999999 ? precise(n) : fmt(n)) + "°"
  const output =
    result?.refraction === undefined ? m.tir : angleText(result.refraction)
  const threshold =
    result?.critical === undefined ? m.none : precise(result.critical) + "°"
  const copy = result
    ? [
        [m.n1, input.n1],
        [m.n2, input.n2],
        [m.angle, precise(result.angle) + "°"],
        [m.refraction, output],
        [m.critical, threshold],
      ]
        .map(
          ([label, value]) =>
            label +
            " · " +
            (lang === "ar" || lang === "he"
              ? "\u2068" + value + "\u2069"
              : value)
        )
        .join("\n")
    : ""
  function field(key: keyof typeof input) {
    return (
      <div className={key === "angle" ? "grid min-w-0 gap-1.5" : "contents"}>
        <Label htmlFor={id + key}>
          {m[key]}
          {key === "angle" && " (°)"}
        </Label>
        <Input
          id={id + key}
          required
          dir="ltr"
          inputMode="decimal"
          autoComplete="off"
          className="h-11 min-w-0 tabular-nums md:text-base"
          aria-invalid={!!errors[key]}
          aria-describedby={errors[key] ? id + key + "error" : undefined}
          value={input[key]}
          onChange={(e) =>
            setInput({
              ...input,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
        />
        {errors[key] && (
          <p
            role="alert"
            id={id + key + "error"}
            className="col-span-full text-sm text-destructive"
          >
            {key === "angle" ? m.invalidAngle : m.invalidIndex}
          </p>
        )}
      </div>
    )
  }
  function medium(key: "n1" | "n2", label: string) {
    return (
      <div className="grid min-w-0 grid-cols-2 items-end gap-x-3 gap-y-1.5">
        <Label htmlFor={id + key + "select"}>{label}</Label>
        <select
          id={id + key + "select"}
          className="row-start-2 h-11 w-full min-w-0 rounded-lg border border-input bg-background px-1 text-base dark:scheme-dark"
          value={presets.find((p) => media[p] === calculation[key]) ?? "custom"}
          onChange={(e) => {
            const preset = e.target.value as keyof typeof media | "custom"
            setInput({
              ...input,
              [key]: preset === "custom" ? "" : fmt(media[preset]),
            })
            if (preset === "custom") document.getElementById(id + key)?.focus()
          }}
        >
          {presets.map((p) => (
            <option key={p} value={p}>
              {m[p]}
            </option>
          ))}
          <option value="custom">{m.custom}</option>
        </select>
        {field(key)}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {medium("n1", m.from)}
        {medium("n2", m.to)}
        {field("angle")}
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => setInput({ ...input, n1: input.n2, n2: input.n1 })}
          >
            <ArrowLeftRight />
            {m.swap}
          </Button>
          <Button
            className={action}
            variant="ghost"
            onClick={() => {
              setInput(defaults)
              document.getElementById(id + "n1")?.focus()
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div aria-live="polite" aria-atomic="true">
          {result || Object.keys(errors).length ? (
            <>
              <dl className="grid gap-3 tabular-nums">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                  <dt className="text-sm font-medium">{m.refraction}</dt>
                  <dd className="text-xl font-semibold">
                    <bdi>{result ? output : "—"}</bdi>
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <dt className="text-sm font-medium">{m.critical}</dt>
                  <dd className="text-sm">
                    <bdi>{result ? threshold : "—"}</bdi>
                  </dd>
                </div>
              </dl>
              {result?.refraction === 90 && (
                <p className="mt-3 text-sm">{m.grazing}</p>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {result && <Diagram {...result} />}
        {result && <p className="text-sm text-muted-foreground">{m.hint}</p>}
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
