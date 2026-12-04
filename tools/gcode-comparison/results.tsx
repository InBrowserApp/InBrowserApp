import { Fragment } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Eye } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import type { Measurement, compareGcode } from "./core/compare"
import type { Messages } from "./types"

function duration(lang: string, value: number, delta: boolean) {
  const magnitude = Math.abs(value)
  const sign = delta ? (value < 0 ? "−" : "+") : ""
  const parts = [
    ["hour", Math.floor(magnitude / 3600)],
    ["minute", Math.floor((magnitude % 3600) / 60)],
    ["second", magnitude % 60],
  ] as const
  return parts
    .filter(([unit, count]) => count || (unit === "second" && value === 0))
    .map(([unit, count], index) => {
      const number = new Intl.NumberFormat(lang, {
        style: "unit",
        unit,
        unitDisplay: "narrow",
      }).format(count)
      return (
        <Fragment key={unit}>
          {index > 0 && " "}
          <span className="inline-block whitespace-nowrap">
            {index === 0 && sign}
            {number}
          </span>
        </Fragment>
      )
    })
}

function measurement(lang: string, entry: Measurement, delta?: number) {
  if (entry.unit === "second")
    return duration(lang, delta ?? entry.values[0]!, delta !== undefined)
  const numbers = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 7,
    signDisplay: delta === undefined ? "auto" : "exceptZero",
  })
  const values = (delta === undefined ? entry.values : [delta])
    .map((value) => (value === null ? "—" : numbers.format(value)))
    .join(" / ")
  const units = { meter: "m", gram: "g" }
  return entry.unit === "%"
    ? values + "%"
    : values +
        " " +
        (entry.unit === "meter" || entry.unit === "gram"
          ? units[entry.unit]
          : entry.unit)
}

export function Results({
  rows,
  m,
  lang,
  changesOnly,
  setChangesOnly,
}: {
  rows: ReturnType<typeof compareGcode>
  m: Messages
  lang: string
  changesOnly: boolean
  setChangesOnly: (value: boolean) => void
}) {
  const visible = changesOnly ? rows.filter((row) => row.changed) : rows
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-lg font-semibold">{m.results}</h2>
          {rows.length > 0 && (
            <Button
              type="button"
              aria-pressed={changesOnly}
              variant={changesOnly ? "secondary" : "outline"}
              className="min-h-11 sm:min-h-0"
              onClick={() => setChangesOnly(!changesOnly)}
            >
              <Eye aria-hidden="true" />
              {m.changesOnly}
            </Button>
          )}
        </div>
        {visible.length ? (
          <div className="overflow-hidden rounded-lg border">
            <table className="w-full table-fixed text-sm [&_td]:align-top [&_th]:align-top">
              <thead className="bg-muted/50">
                <tr className="border-b">
                  <th
                    scope="col"
                    className="w-2/5 px-2 py-2 text-start font-medium wrap-anywhere sm:px-3"
                  >
                    {m.parameter}
                  </th>
                  <th
                    scope="col"
                    className="px-2 py-2 text-end font-medium wrap-anywhere sm:px-3"
                  >
                    {m.before}
                  </th>
                  <th
                    scope="col"
                    className="px-2 py-2 text-end font-medium wrap-anywhere sm:px-3"
                  >
                    {m.after}
                  </th>
                </tr>
              </thead>
              <tbody>
                {visible.map(({ key, left, right, changed, delta }) => (
                  <tr
                    className={cn(
                      "border-b last:border-b-0",
                      changed && "bg-accent/40"
                    )}
                    key={key}
                  >
                    <th
                      scope="row"
                      className={cn(
                        "px-2 py-2.5 text-start font-normal wrap-anywhere sm:px-3",
                        changed && "font-medium"
                      )}
                    >
                      {m[key]}
                    </th>
                    <td className="px-2 py-2.5 text-end wrap-anywhere tabular-nums sm:px-3">
                      {left ? (
                        <bdi>{measurement(lang, left)}</bdi>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          {m.missing}
                        </span>
                      )}
                    </td>
                    <td className="px-2 py-2.5 text-end wrap-anywhere tabular-nums sm:px-3">
                      {right ? (
                        <bdi className={changed ? "font-medium" : undefined}>
                          {measurement(lang, right)}
                        </bdi>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          {m.missing}
                        </span>
                      )}
                      {right && changed && delta !== undefined && (
                        <span className="mt-0.5 block text-xs text-muted-foreground">
                          <bdi>{measurement(lang, right, delta)}</bdi>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            {rows.length ? m.noChanges : m.noSettings}
          </p>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
