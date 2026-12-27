import { useId, useEffect, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@workspace/ui/components/ui/toggle-group"
import {
  calculate,
  fractional,
  initial,
  rates,
  type Settings,
} from "./core/shutter"
import type en from "./messages/en.json"
export type Messages = typeof en
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const line = "flex flex-wrap items-center justify-between gap-2"
const action = "min-h-10 h-auto max-w-full whitespace-normal"
const field = "grid min-w-0 gap-2 text-sm font-medium"

export default function ShutterAngleCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, set] = useState(initial)
  const { mode, rate } = input
  const id = useId()
  const { result, error, speeds } = calculate(input, lang)
  const output = mode === "angle" ? "speed" : "angle"
  const ntsc = fractional[rate]
  const number = new Intl.NumberFormat(lang, { useGrouping: false }).format
  const copy = result
    ? [
        [m.rate, result.fps + " fps"],
        [m.angle, result.angle],
        [m.speed, result.speed],
        [m.time, result.time],
        [m.duration, result.duration],
      ]
        .map(([label, text]) => label + ": " + text)
        .join("\n")
    : ""
  function editor(key: "custom" | "angle" | "speed") {
    const bad =
      key === "custom"
        ? error === "rateError"
        : error === "angleError" || error === "speedError" || error === "long"
    return (
      <Input
        dir="ltr"
        autoComplete="off"
        inputMode={key === "speed" ? "text" : "decimal"}
        className="h-11 min-w-0 tabular-nums md:text-base"
        aria-invalid={bad}
        aria-describedby={bad ? id : undefined}
        value={input[key]}
        onChange={(e) => set({ ...input, [key]: e.target.value })}
      />
    )
  }
  return (
    <div className="grid min-w-0 gap-4 md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className={line}>
          <h2 className="font-medium">{m.settings}</h2>
          <Button
            size="sm"
            variant="ghost"
            className={action}
            onClick={() => set(initial)}
          >
            {m.reset}
          </Button>
        </div>
        <div className="grid gap-2">
          <label className={field}>
            {m.rate}
            <select
              className="h-11 min-w-0 rounded-md border border-input bg-background px-3 text-base font-normal dark:scheme-dark"
              value={rate}
              onChange={(e) =>
                set({ ...input, rate: e.target.value as Settings["rate"] })
              }
            >
              {rates.map((r) => (
                <option key={r} value={r}>
                  {number(Number(r))} fps
                </option>
              ))}
              <option value="custom">{m.custom}</option>
            </select>
          </label>
          {rate === "custom" && (
            <label className={field}>
              {m.custom} (fps){editor("custom")}
            </label>
          )}
          {ntsc && (
            <p className="text-sm text-muted-foreground">
              {m.ntsc.replace("{rate}", "\u2066" + ntsc + "/1001\u2069")}
            </p>
          )}
        </div>
        <div className={field}>
          <span>{m.known}</span>
          <ToggleGroup
            type="single"
            variant="outline"
            aria-label={m.known}
            className="w-full"
            value={mode}
            onValueChange={(v) => {
              if (v === "angle") set({ ...input, mode: v })
              if (v === "speed")
                set({
                  ...input,
                  mode: v,
                  speed: input.speed || speeds[1] || "",
                })
            }}
          >
            {(["angle", "speed"] as const).map((k) => (
              <ToggleGroupItem
                key={k}
                value={k}
                className={
                  action +
                  " min-w-0 flex-1 py-2 leading-snug max-[380px]:text-xs"
                }
              >
                {m[k]}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <div className="grid gap-2">
          <label className={field}>
            {m[mode]} ({mode === "angle" ? "°" : "s"}){editor(mode)}
          </label>
          {mode === "speed" && (
            <p className="text-sm text-muted-foreground">{m.hint}</p>
          )}
          <div className="flex flex-wrap gap-2">
            {(mode === "angle"
              ? [90, 172.8, 180, 360].map(number)
              : speeds
            ).map((v) => (
              <Button
                key={v}
                variant="outline"
                size="sm"
                className={action + " grow"}
                onClick={() => set({ ...input, [mode]: v })}
              >
                <bdi dir="ltr">
                  {v}
                  {mode === "angle" ? "°" : ""}
                </bdi>
              </Button>
            ))}
          </div>
        </div>
      </fieldset>
      <div className={panel}>
        <div role="status" className="grid gap-4">
          <div className={line}>
            <div className="grid min-w-0 gap-2">
              <h2 className="font-medium">{m[output]}</h2>
              <bdi dir="ltr" className="text-3xl font-semibold tabular-nums">
                {result?.[output] ?? "—"}
              </bdi>
            </div>
            {result && (
              <div
                aria-hidden
                className="size-16 shrink-0 rounded-full border bg-muted text-primary"
                style={{
                  backgroundImage:
                    "conic-gradient(currentColor " +
                    result.degrees +
                    "deg, transparent 0)",
                }}
              />
            )}
          </div>
          {error && (
            <p
              id={id}
              className={
                error === "empty"
                  ? "text-sm text-muted-foreground"
                  : "text-sm text-destructive"
              }
            >
              {m[error]}
            </p>
          )}
          {result && (
            <dl className="grid gap-3 border-t pt-4">
              {([mode, "time", "duration"] as const).map((k) => (
                <div key={k} className={line}>
                  <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi dir="ltr">{result[k]}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <ToolCopyButton
          key={copy}
          disabled={!ready}
          value={copy}
          variant="default"
          size="default"
          className={action}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </div>
      {result && (
        <div className={panel + " md:col-span-2"}>
          <table className="w-full table-fixed text-start text-xs tabular-nums sm:text-sm">
            <caption className="pb-3 text-start text-base font-medium">
              {m.comparison} · <bdi dir="ltr">{result.angle}</bdi>
            </caption>
            <thead>
              <tr className="text-muted-foreground">
                {["fps", m.speed, m.time].map((label, i) => (
                  <th
                    key={label}
                    scope="col"
                    className={
                      (i ? "text-end" : "w-1/6 text-start") +
                      " pb-2 font-medium"
                    }
                  >
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.comparison.map((row) => (
                <tr key={row.rate} className="border-t">
                  <th scope="row" className="py-2 text-start font-medium">
                    {number(row.rate)}
                  </th>
                  <td className="text-end">
                    <bdi dir="ltr">{row.speed}</bdi>
                  </td>
                  <td className="text-end">
                    <bdi dir="ltr">{row.time}</bdi>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
