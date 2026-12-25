import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  calculate,
  depths,
  emptyFields,
  rates,
  sample,
  times,
  units,
  type Mode,
} from "./core/audio"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"

export default function AudioFileSizeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [mode, setMode] = useState<Mode>("size")
  const [input, setInput] = useState(sample)
  const { result, errors, timeError } = calculate(input, mode, lang)
  const title = mode === "size" ? m.estimate : m.available
  const copy = result
    ? [
        title +
          ": " +
          result.main +
          (result.binary ? " · " + result.binary : ""),
        m.bitrate + ": " + result.bitrate,
        m.minute + ": " + result.minute,
      ].join("\n")
    : ""
  function amount(key: "capacity" | "channels" | "bitrate") {
    const error = errors[key]
    const hint =
      key === "channels" ? m.channelHint : key === "bitrate" ? m.rateHint : null
    return (
      <div className="grid min-w-0 gap-2" key={key}>
        <Label htmlFor={id + key} className="leading-snug">
          {m[key]}
        </Label>
        <div className="flex items-center gap-2">
          <Input
            id={id + key}
            dir="ltr"
            autoComplete="off"
            className="h-11 min-w-0 md:text-base"
            inputMode={key === "channels" ? "numeric" : "decimal"}
            value={input[key]}
            onChange={(e) => setInput({ ...input, [key]: e.target.value })}
            aria-invalid={!!error}
            aria-describedby={hint || error ? id + key + "hint" : undefined}
          />
          {key === "capacity" && (
            <select
              dir="ltr"
              className={select + " w-24 shrink-0"}
              aria-label={m.unit}
              value={input.unit}
              onChange={(e) =>
                setInput({
                  ...input,
                  unit: e.target.value as keyof typeof units,
                })
              }
            >
              {Object.keys(units).map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          )}
          {key === "bitrate" && (
            <span className="shrink-0 whitespace-nowrap" dir="ltr">
              kbps
            </span>
          )}
        </div>
        {(hint || error) && (
          <p
            id={id + key + "hint"}
            className={
              error
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
            aria-live="polite"
          >
            {error ? m[error] : hint}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset aria-label={m.calculate} disabled={!ready} className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.calculate}</h2>
          <div className="grid max-w-full grid-cols-2 gap-1 rounded-lg bg-muted p-1">
            {(["size", "time"] as const).map((key) => (
              <Button
                type="button"
                key={key}
                variant={key === mode ? "default" : "ghost"}
                aria-pressed={key === mode}
                className="h-auto min-h-9 min-w-0 px-2 whitespace-normal"
                onClick={() => setMode(key)}
              >
                {m[key]}
              </Button>
            ))}
          </div>
        </div>
        {mode === "time" ? (
          amount("capacity")
        ) : (
          <fieldset className="grid min-w-0 grid-cols-3 gap-2">
            <legend className="mb-2 text-sm font-medium">{m.duration}</legend>
            {times.map((key) => (
              <div
                className="row-span-2 grid min-w-0 grid-rows-subgrid gap-1"
                key={key}
              >
                <Label
                  htmlFor={id + key}
                  className="self-end text-xs leading-snug text-muted-foreground"
                >
                  {m[key]}
                </Label>
                <Input
                  dir="ltr"
                  id={id + key}
                  autoComplete="off"
                  placeholder="0"
                  inputMode={key === "seconds" ? "decimal" : "numeric"}
                  className="h-11 min-w-0 md:text-base"
                  value={input[key]}
                  onChange={(e) =>
                    setInput({ ...input, [key]: e.target.value })
                  }
                  aria-invalid={timeError}
                  aria-describedby={timeError ? id + "error" : undefined}
                />
              </div>
            ))}
            {timeError && (
              <p
                role="status"
                className="col-span-full text-sm text-destructive"
                id={id + "error"}
              >
                {m.timeError}
              </p>
            )}
          </fieldset>
        )}
        <fieldset className="grid min-w-0 gap-2">
          <legend className="mb-2 text-sm font-medium">{m.format}</legend>
          {(["pcm", "encoded"] as const).map((key) => (
            <label
              key={key}
              className="flex min-h-7 cursor-pointer items-center gap-2 text-sm"
            >
              <input
                type="radio"
                className="size-4 shrink-0 accent-primary dark:scheme-dark"
                name={id + "format"}
                checked={input.pcm === (key === "pcm")}
                onChange={() => setInput({ ...input, pcm: key === "pcm" })}
              />
              {m[key]}
            </label>
          ))}
        </fieldset>
        {input.pcm ? (
          <>
            <div className="grid min-w-0 grid-cols-2 gap-3">
              {(["rate", "depth"] as const).map((key) => (
                <label
                  key={key}
                  className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2 text-sm font-medium"
                >
                  <span className="self-end">{m[key]}</span>
                  <select
                    dir="ltr"
                    className={select + " w-full font-normal"}
                    value={input[key]}
                    onChange={(e) =>
                      setInput({ ...input, [key]: Number(e.target.value) })
                    }
                  >
                    {(key === "rate" ? rates : depths).map((n) => (
                      <option key={n} value={n}>
                        {key === "rate"
                          ? (n / 1000).toLocaleString(lang) + " kHz"
                          : n}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
            {amount("channels")}
          </>
        ) : (
          amount("bitrate")
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            className={action}
            variant="outline"
            onClick={() => {
              setInput(sample)
              setMode("size")
            }}
          >
            {m.example}
          </Button>
          <Button
            type="button"
            className={action}
            variant="ghost"
            onClick={() => setInput({ ...input, ...emptyFields })}
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30"} aria-label={title}>
        <div aria-live="polite" className="grid min-w-0 gap-3 tabular-nums">
          <h2 className="font-medium">{title}</h2>
          {result ? (
            <>
              <div className="grid gap-1">
                <bdi
                  className="w-fit max-w-full text-3xl font-semibold"
                  dir="ltr"
                >
                  {result.main}
                </bdi>
                {result.binary ? (
                  <bdi className="w-fit text-muted-foreground" dir="ltr">
                    {result.binary}
                  </bdi>
                ) : (
                  <span className="text-sm text-muted-foreground">
                    {m.clock}
                  </span>
                )}
              </div>
              <dl className="grid gap-3 border-t pt-4 text-sm">
                {(["bitrate", "minute"] as const).map((key) => (
                  <div
                    key={key}
                    className="flex flex-wrap justify-between gap-2"
                  >
                    <dt>{m[key]}</dt>
                    <dd dir="ltr" className="font-medium">
                      {result[key]}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          )}
        </div>
        <ToolCopyButton
          className={action + " justify-self-start"}
          variant="default"
          key={copy}
          value={copy}
          disabled={!ready}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
