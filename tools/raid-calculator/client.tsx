import { useId, useState } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate } from "./core/raid"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function RaidCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [count, setCount] = useState("4")
  const [size, setSize] = useState("8")
  const [unit, setUnit] = useState("TB")
  const result = calculate(count, size, unit, lang)
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  function capacity(gb: number) {
    return (
      <div className="flex flex-wrap items-baseline gap-x-2">
        <bdi dir="ltr" className="font-semibold">
          {(gb / 1000).toLocaleString(lang)} TB
        </bdi>
        <bdi dir="ltr" className="text-sm text-muted-foreground">
          {((gb * 1e9) / 2 ** 40).toLocaleString(lang, {
            maximumFractionDigits: gb < 1000 ? 6 : 3,
          })}{" "}
          TiB
        </bdi>
      </div>
    )
  }
  return (
    <div className="space-y-5 [overflow-wrap:anywhere]">
      <div className="space-y-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid gap-4 sm:grid-cols-2 sm:grid-rows-[auto_auto_auto] sm:gap-y-2">
          {(["count", "size"] as const).map((key) => {
            const drives = key === "count"
            const error = drives ? "countError" : "sizeError"
            const invalid = result[error]
            return (
              <div
                key={key}
                className="grid min-w-0 gap-2 sm:row-span-3 sm:grid-rows-subgrid"
              >
                <Label htmlFor={id + key} className="leading-snug">
                  {m[key]}
                </Label>
                <div className="flex gap-2">
                  <Input
                    id={id + key}
                    dir="ltr"
                    className="h-11"
                    inputMode={drives ? "numeric" : "decimal"}
                    value={drives ? count : size}
                    aria-invalid={!!invalid}
                    aria-describedby={invalid ? id + error : undefined}
                    onChange={(e) =>
                      (drives ? setCount : setSize)(e.target.value)
                    }
                  />
                  {!drives && (
                    <select
                      aria-label={m.unit}
                      dir="ltr"
                      className="h-11 w-24 shrink-0 rounded-lg border border-input bg-background px-2 text-sm dark:scheme-dark"
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                    >
                      <option>TB</option>
                      <option>GB</option>
                    </select>
                  )}
                </div>
                {invalid && (
                  <p
                    id={id + error}
                    role="alert"
                    className="text-sm text-destructive"
                  >
                    {m[error]}
                  </p>
                )}
              </div>
            )
          })}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </div>
      <div aria-live="polite" className="space-y-3 tabular-nums">
        {result.rows ? (
          <>
            <div className="flex flex-wrap items-baseline gap-x-3">
              <span className="text-sm text-muted-foreground">{m.raw}</span>
              {capacity(result.raw)}
            </div>
            <div className="overflow-hidden rounded-xl border">
              <table className="w-full table-fixed text-start text-sm [&_td]:p-2 sm:[&_td]:p-4 [&_th]:p-2 [&_th]:text-start [&_th]:font-medium sm:[&_th]:p-4">
                <thead className="bg-muted/60 text-xs text-muted-foreground sm:text-sm">
                  <tr>
                    <th scope="col" className="w-[26%] sm:w-1/5">
                      RAID
                    </th>
                    <th scope="col" className="w-[43%] sm:w-[46%]">
                      {m.usable}
                      <span className="block text-xs">{m.efficiency}</span>
                    </th>
                    <th scope="col">{m.failures}</th>
                  </tr>
                </thead>
                <tbody>
                  {result.rows.map((row) => (
                    <tr key={row.level} className="border-t">
                      <th scope="row">
                        <bdi dir="ltr">RAID {row.level}</bdi>
                      </th>
                      {"reason" in row && row.reason ? (
                        <td colSpan={2} className="text-muted-foreground">
                          {m[row.reason]}
                        </td>
                      ) : (
                        <>
                          <td>
                            {capacity(row.usable)}
                            <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                              <div className="h-1.5 w-[46%] max-w-40 shrink-0 overflow-hidden rounded-full bg-muted">
                                <div
                                  className="h-full rounded-full bg-primary"
                                  style={{
                                    width:
                                      (row.usable / result.raw) * 100 + "%",
                                  }}
                                />
                              </div>
                              {percent.format(row.usable / result.raw)}
                            </div>
                          </td>
                          <td className="text-base">
                            {row.failures.toLocaleString(lang)}
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-muted-foreground">{m.tolerance}</p>
          </>
        ) : (
          !result.countError &&
          !result.sizeError && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )
        )}
      </div>
    </div>
  )
}
