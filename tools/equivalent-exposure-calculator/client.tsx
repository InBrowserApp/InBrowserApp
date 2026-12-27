import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import {
  reference,
  example,
  fields,
  options,
  calculate,
  settingFormatter,
  type Field,
} from "./core/exposure"
import type english from "./messages/en.json"
export type Messages = typeof english

const detailKeys = ["exact", "difference", "ev"] as const
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-1 text-base dark:scheme-dark sm:px-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
export default function EquivalentExposureCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [base, setBase] = useState(reference)
  const [next, setNext] = useState(example)
  const [solve, setSolve] = useState<Field>("shutter")
  const { nearest, value, stops, ev, outside } = calculate(base, next, solve)
  const setting = settingFormatter(lang)
  const matched = setting(solve, nearest)
  function displayStops(n: number, signDisplay: "auto" | "exceptZero") {
    return (Math.abs(n) < 1e-10 ? 0 : n).toLocaleString(lang, {
      signDisplay,
      ...(Math.abs(n) < 0.01
        ? { maximumSignificantDigits: 2 }
        : { maximumFractionDigits: 2 }),
    })
  }
  const details = {
    exact: stops === 0 ? matched : setting(solve, value),
    difference: displayStops(stops, "exceptZero"),
    ev: displayStops(ev, "auto"),
  }
  const iso = (s: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + s + "\u2069" : s
  const row = (s: typeof base) =>
    iso(fields.map((k) => setting(k, s[k])).join(" · "))
  const copy = [
    m.reference + " · " + row(base),
    m.target + " · " + row({ ...next, [solve]: nearest }),
    ...detailKeys.map((k) => m[k] + " · " + iso(details[k])),
    ...(outside ? [m.range] : []),
  ].join("\n")
  function control(k: Field, source: boolean) {
    const settings = source ? base : next
    const change = source ? setBase : setNext
    return (
      <select
        aria-label={(source ? m.reference : m.target) + " · " + m[k]}
        dir="ltr"
        className={selectClass}
        value={settings[k]}
        onChange={(e) => change({ ...settings, [k]: Number(e.target.value) })}
      >
        {options[k].map((n) => (
          <option key={n} value={n}>
            {setting(k, n)}
          </option>
        ))}
      </select>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[1.2fr_1fr]">
      <fieldset disabled={!ready} className={panel}>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
          <Label htmlFor={id}>{m.solve}</Label>
          <select
            id={id}
            className={selectClass + " col-span-2 sm:col-span-1"}
            value={solve}
            onChange={(e) => {
              setNext({ ...next, [solve]: nearest })
              setSolve(e.target.value as Field)
            }}
          >
            {fields.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
          <Button
            size="sm"
            className={action + " col-start-2 row-start-1 sm:col-start-3"}
            variant="ghost"
            onClick={() => {
              setBase(reference)
              setNext(example)
              setSolve("shutter")
            }}
          >
            {m.reset}
          </Button>
        </div>
        <div className="grid grid-cols-2 items-center gap-x-2 gap-y-2 border-t pt-4 text-sm sm:gap-x-4">
          <h2 className="self-end font-semibold">{m.reference}</h2>
          <h2 className="self-end font-semibold">{m.target}</h2>
          {fields.map((k) => (
            <div
              key={k}
              className="col-span-2 grid grid-cols-subgrid items-center gap-y-1.5"
            >
              <span className="col-span-2 text-muted-foreground">{m[k]}</span>
              {control(k, true)}
              {solve === k ? (
                <bdi
                  dir="ltr"
                  className="flex min-h-11 items-center rounded-lg bg-muted px-2 text-base font-semibold"
                >
                  {matched}
                </bdi>
              ) : (
                control(k, false)
              )}
            </div>
          ))}
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30 tabular-nums"}>
        <div role="status" className="grid min-w-0 gap-3">
          <h2 className="text-sm font-medium">
            {m.match} · {m[solve]}
          </h2>
          <bdi dir="ltr" className="justify-self-start text-3xl font-semibold">
            {matched}
          </bdi>
          <dl>
            {detailKeys.map((k) => (
              <div
                key={k}
                className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t py-2.5 text-sm"
              >
                <dt className="text-muted-foreground">{m[k]}</dt>
                <dd className="font-medium" dir="ltr">
                  {details[k]}
                </dd>
              </div>
            ))}
          </dl>
          {outside && <p className="text-sm">{m.range}</p>}
        </div>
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
