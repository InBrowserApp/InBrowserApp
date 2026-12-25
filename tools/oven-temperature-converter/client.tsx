import { useEffect, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { scales, settings } from "./core/settings"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function OvenTemperatureConverter({
  messages: m,
}: {
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [current, setCurrent] = useState(() =>
    settings.find((row) => row.fahrenheit === 350)!
  )
  const titles = {
    fahrenheit: "°F",
    celsius: "°C",
    fan: m.fanShort,
    gas: m.gasShort,
  }
  const summary = scales.map((k) => m[k] + ": " + current[k]).join("\n")
  return (
    <div className="grid min-w-0 gap-6 [overflow-wrap:anywhere]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-medium">{m.settings}</h2>
          <ToolCopyButton
            key={current.gas}
            value={summary}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 max-w-full whitespace-normal"
          />
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="grid min-w-0 grid-cols-2 gap-4 md:grid-cols-4">
          {scales.map((k) => (
            <label
              key={k}
              className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2 text-sm font-medium"
            >
              <span className="self-end">{m[k]}</span>
              <select
                className="h-12 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-xl font-semibold tabular-nums dark:scheme-dark"
                dir="ltr"
                value={current[k]}
                onChange={(e) => setCurrent(settings[e.target.selectedIndex]!)}
              >
                {settings.map((row) => (
                  <option key={row.gas} value={row[k]}>
                    {row[k]}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <span role="status" className="sr-only">
          {summary}
        </span>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </fieldset>
      <table className="w-full table-fixed text-center text-sm tabular-nums">
        <caption className="pb-3 text-start text-lg font-medium">
          {m.chart}
        </caption>
        <thead className="bg-muted text-foreground">
          <tr>
            {scales.map((k) => (
              <th
                className="px-1 py-2 font-medium max-sm:[&:nth-child(-n+2)]:w-[18%]"
                scope="col"
                key={k}
              >
                <bdi>{titles[k]}</bdi>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {settings.map((row) => (
            <tr
              key={row.gas}
              aria-current={current === row}
              className="border-b aria-[current=true]:bg-primary aria-[current=true]:font-semibold aria-[current=true]:text-primary-foreground"
            >
              {scales.map((k) => (
                <td key={k} className="py-2">
                  <bdi dir="ltr">{row[k]}</bdi>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
