import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@workspace/ui/components/ui/toggle-group"
import { RotateCcw } from "@workspace/ui/icons"
import { defaults, plan } from "./core/plan"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const choices = { alpha: [1, 5, 10], power: [80, 90, 95] }

export default function AbTestSampleSizeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(defaults)
  const r = plan(input, lang)
  const show = new Intl.NumberFormat(lang).format
  const percent = (n: number) =>
    (n / 100).toLocaleString(lang, { style: "percent" })
  const rows: [string, string][] = []
  if (!r.error) {
    rows.push([m.each, show(r.each)], [m.total, show(r.total)])
    if (r.days) rows.push([m.days, show(r.days)])
    rows.push(
      [m.points, r.points.toLocaleString(lang, { signDisplay: "always" })],
      [
        m.lift,
        r.lift.toLocaleString(lang, {
          style: "percent",
          maximumSignificantDigits: 6,
          signDisplay: "always",
        }),
      ]
    )
  }
  const rtl = lang === "ar" || lang === "he"
  function line([label, value]: [string, string]) {
    return label + " — " + (rtl ? "\u2066" + value + "\u2069" : value)
  }
  const copy = r.error
    ? ""
    : [
        m.plan,
        m.design,
        line([m.baseline, show(r.baseline)]),
        line([m.target, show(r.target)]),
        line([m.alpha, percent(input.alpha)]),
        line([m.power, percent(input.power)]),
        ...(r.traffic
          ? [
              line([
                m.traffic,
                r.traffic.toLocaleString(lang, { useGrouping: false }),
              ]),
            ]
          : []),
        ...rows.map(line),
      ].join("\n")
  const error = r.field && (
    <p id={id + "error"} role="alert" className="text-sm text-destructive">
      {m[r.error]}
    </p>
  )
  function field(k: "baseline" | "target" | "traffic") {
    const invalid = r.field === k
    return (
      <div className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2">
        <Label htmlFor={id + k} className="leading-snug">
          {m[k]}
        </Label>
        <Input
          id={id + k}
          autoComplete="off"
          dir="ltr"
          inputMode={k === "traffic" ? "numeric" : "decimal"}
          value={input[k]}
          className="h-11 tabular-nums md:text-base"
          aria-invalid={invalid}
          aria-describedby={invalid ? id + "error" : undefined}
          onChange={(e) =>
            setInput({
              ...input,
              [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
        />
      </div>
    )
  }
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.settings}</h2>
          <Button
            size="sm"
            variant="ghost"
            className={action}
            onClick={() => setInput(defaults)}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div className="grid min-w-0 grid-cols-2 gap-3">
          {field("baseline")}
          {field("target")}
        </div>
        {r.field !== "traffic" && error}
        {field("traffic")}
        {r.field === "traffic" && error}
        {(["alpha", "power"] as const).map((k) => (
          <div className={bar} key={k}>
            <span id={id + k} className="text-sm font-medium">
              {m[k]}
            </span>
            <ToggleGroup
              type="single"
              variant="outline"
              dir="ltr"
              aria-labelledby={id + k}
              value={String(input[k])}
              onValueChange={(v) => {
                if (v) setInput({ ...input, [k]: Number(v) })
              }}
            >
              {choices[k].map((n) => (
                <ToggleGroupItem
                  key={n}
                  value={String(n)}
                  className="min-h-10 min-w-12 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                >
                  {percent(n)}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
        ))}
      </section>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.plan}</h2>
          {copy && (
            <ToolCopyButton
              key={copy}
              value={copy}
              className={action}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.design}</p>
        <div role="status">
          {r.error ? (
            <p className="text-sm text-muted-foreground">
              {r.field ? "—" : m[r.error]}
            </p>
          ) : (
            <dl className="divide-y">
              {rows.map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2 first:pt-0 last:pb-0"
                >
                  <dt className="text-sm">{label}</dt>
                  <dd dir="ltr" className="font-semibold tabular-nums">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>
    </div>
  )
}
