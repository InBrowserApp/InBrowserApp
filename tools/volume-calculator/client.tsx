import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  SolidFields,
  useSolidInput,
} from "@workspace/ui/components/tool/solid-fields"
import { calculate, formulas, units } from "./core/volume"
import type english from "./messages/en.json"
export type Messages = typeof english
export default function VolumeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const state = useSolidInput("box", "20")
  const { shape, round, input, ready } = state
  const { fields, errors, volume } = calculate(shape, round, input, lang)
  const circular = fields.includes(round)
  const rows = volume
    ? Object.entries(units).map(([unit, factor]) => {
        const n = volume.div(factor).toSignificantDigits(12)
        const value = n.toNumber().toLocaleString(lang, {
          useGrouping: false,
          maximumSignificantDigits: 12,
          notation: n.e < -6 || n.e >= 15 ? "scientific" : "standard",
        })
        return {
          label: unit === "us" || unit === "imperial" ? m[unit] : unit,
          value,
        }
      })
    : []
  const copy = rows.map(({ label, value }) => value + " " + label).join("\n")
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <SolidFields
        lang={lang}
        messages={m}
        state={state}
        fields={fields}
        errors={errors}
        hint={m.hint}
      />
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.volume}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="min-h-9"
          />
        </div>
        <div className="rounded-lg bg-muted p-4 text-center text-lg" dir="ltr">
          V = {formulas[shape]}
          {circular && round === "diameter" && (
            <div className="text-sm text-muted-foreground">r = d / 2</div>
          )}
        </div>
        <div aria-live="polite">
          {!volume ? (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          ) : (
            <dl className="divide-y">
              {rows.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex flex-wrap items-baseline justify-between gap-x-3 py-3"
                >
                  <dt className="text-sm text-muted-foreground">
                    <bdi>{label}</bdi>
                  </dt>
                  <dd className="min-w-0 font-semibold tabular-nums" dir="ltr">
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
