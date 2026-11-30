import { useMemo } from "react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"

import type { calculatePrintCost } from "./core/cost"
import type Messages from "./messages/en.json"

export function CostBreakdown({
  estimate,
  parts,
  status,
  lang,
  currency,
  messages: m,
}: {
  estimate?: ReturnType<typeof calculatePrintCost>
  parts?: number
  status: string
  lang: string
  currency: string
  messages: typeof Messages
}) {
  const money = useMemo(
    () =>
      new Intl.NumberFormat(
        lang,
        currency
          ? { style: "currency", currency }
          : { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      ),
    [lang, currency]
  )
  const measure = useMemo(
    () => new Intl.NumberFormat(lang, { maximumFractionDigits: 4 }),
    [lang]
  )

  const amounts = estimate
    ? [
        { label: m.filamentCost, value: money.format(estimate.filamentCost) },
        {
          label: m.electricityCost,
          value:
            estimate.electricityCost === undefined
              ? undefined
              : money.format(estimate.electricityCost),
        },
        {
          label: m.machineCost,
          value:
            estimate.machineCost === undefined
              ? undefined
              : money.format(estimate.machineCost),
        },
        {
          label: m.energyUsed,
          value:
            estimate.energyUsed === undefined
              ? undefined
              : `${measure.format(estimate.energyUsed)} kWh`,
        },
      ]
    : []

  return (
    <Card className="lg:sticky lg:top-6">
      <CardHeader>
        <CardTitle>{m.result}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div role="status">
          {estimate ? (
            <dl className="rounded-lg bg-muted/65 p-4">
              <dt className="text-sm font-medium">{m.total}</dt>
              <dd className="mt-1 text-3xl font-semibold wrap-anywhere tabular-nums">
                <bdi>{money.format(estimate.total)}</bdi>
              </dd>
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">{status}</p>
          )}
        </div>
        {estimate && (
          <>
            {parts !== undefined && parts > 1 && (
              <dl className="flex flex-wrap items-baseline justify-between gap-2 px-1 text-sm">
                <dt>{m.perPart}</dt>
                <dd className="font-semibold wrap-anywhere tabular-nums">
                  <bdi>{money.format(estimate.perPart)}</bdi>
                </dd>
              </dl>
            )}
            <dl className="grid gap-2 border-t px-1 pt-3 text-sm">
              {amounts.map(({ label, value }) =>
                value === undefined ? null : (
                  <div
                    key={label}
                    className="flex flex-wrap justify-between gap-2"
                  >
                    <dt>{label}</dt>
                    <dd className="wrap-anywhere tabular-nums">
                      <bdi>{value}</bdi>
                    </dd>
                  </div>
                )
              )}
            </dl>
          </>
        )}
      </CardContent>
    </Card>
  )
}
