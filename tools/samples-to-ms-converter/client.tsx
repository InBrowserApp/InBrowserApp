/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import type { Decimal } from "decimal.js"
import { convert, type Mode } from "./core/samples"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5"

export default function SamplesToMsConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 6,
  }).format
  const formatDecimal = (value: Decimal) =>
    format(value.toFixed() as `${number}`)
  const defaults = { rate: format(48000), samples: format(256), ms: format(5) }
  const [values, setValues] = useState(defaults)
  const [mode, setMode] = useState<Mode>("samples")
  const { rate, input, buffers, result } = convert(
    values.rate,
    values[mode],
    mode,
    lang
  )
  const fromMs = mode === "ms"
  const answer = fromMs ? m.nearest : m.ms
  const value = result && formatDecimal(fromMs ? result.samples : result.ms)

  function field(key: Mode | "rate", invalid: boolean) {
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key}>{m[key]}</Label>
        <Input
          id={id + key}
          dir="ltr"
          autoComplete="off"
          required
          inputMode={key === "ms" ? "decimal" : "numeric"}
          className="h-11 md:text-base"
          value={values[key]}
          onChange={(event) =>
            setValues({ ...values, [key]: event.target.value })
          }
          aria-invalid={invalid}
          aria-describedby={invalid ? id + key + "Error" : undefined}
        />
        {invalid && (
          <p
            id={id + key + "Error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[`${key}Error`]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <div className="grid min-w-0 gap-4">
        <fieldset className={panel} disabled={!ready}>
          <div className="grid gap-2">
            {field("rate", rate === null)}
            <div className="flex flex-wrap gap-2">
              {[44100, 48000, 96000].map((hz) => (
                <Button
                  key={hz}
                  variant={rate?.eq(hz) ? "secondary" : "outline"}
                  aria-pressed={!!rate?.eq(hz)}
                  className="h-11 flex-1 px-2 aria-pressed:ring-1 aria-pressed:ring-foreground/50"
                  onClick={() => setValues({ ...values, rate: format(hz) })}
                >
                  <bdi dir="ltr">{format(hz / 1000)} kHz</bdi>
                </Button>
              ))}
            </div>
          </div>
          <div
            role="group"
            aria-label={m.input}
            className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1"
          >
            {(["samples", "ms"] as const).map((key) => (
              <Button
                key={key}
                variant={key === mode ? "default" : "ghost"}
                aria-pressed={key === mode}
                className="h-auto min-h-11 min-w-0 whitespace-normal"
                onClick={() => setMode(key)}
              >
                {m[key]}
              </Button>
            ))}
          </div>
          {field(mode, input === null)}
          <Button
            variant="outline"
            className="h-11 justify-self-start"
            onClick={() => {
              setValues(defaults)
              setMode("samples")
            }}
          >
            <RotateCcw aria-hidden />
            {m.reset}
          </Button>
        </fieldset>
        <div className={panel + " bg-muted/30"}>
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium">{answer}</span>
            {value && (
              <ToolCopyButton
                key={value}
                size="icon-sm"
                className="size-11 sm:size-9"
                value={value}
                disabled={!ready}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
            )}
          </div>
          <div role="status" className="grid gap-2 tabular-nums">
            {result ? (
              <>
                <strong
                  className={
                    value && value.length > 11
                      ? "text-base font-semibold sm:text-xl"
                      : "text-3xl font-semibold"
                  }
                >
                  <bdi dir="ltr">
                    {value}
                    {!fromMs && " ms"}
                  </bdi>
                </strong>
                {fromMs && (
                  <p className="text-sm text-muted-foreground">
                    {m.actual}{" "}
                    <bdi dir="ltr">{formatDecimal(result.ms)} ms</bdi>
                  </p>
                )}
              </>
            ) : (
              <p className="text-sm text-muted-foreground">{m.empty}</p>
            )}
          </div>
        </div>
      </div>
      {buffers && (
        <div className={panel}>
          <table className="w-full table-auto tabular-nums">
            <caption className="pb-3 text-start font-medium">
              {m.buffers}
            </caption>
            <thead className="text-sm text-muted-foreground">
              <tr>
                <th className="pb-2 text-start font-medium">{m.samples}</th>
                <th className="pb-2 text-end font-medium">{m.ms}</th>
              </tr>
            </thead>
            <tbody>
              {buffers.map(({ samples, ms }) => (
                <tr key={samples} className="border-t">
                  <td className="py-2.5">{format(samples)}</td>
                  <td className="py-2.5 text-end">
                    <bdi dir="ltr">{formatDecimal(ms)}</bdi>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-sm text-muted-foreground">{m.note}</p>
        </div>
      )}
    </div>
  )
}
