import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Button } from "@workspace/ui/components/ui/button"
import { estimate, examples, type Field } from "./core/paint"
import type english from "./messages/en.json"
export type Messages = typeof english
const fieldGrid =
  "grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"

export default function PaintCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [system, setSystem] = useState<keyof typeof examples>("metric")
  const [mode, setMode] = useState<"room" | "area">("room")
  const room = mode === "room"
  const [data, setData] = useState(() => ({
    ...examples,
    metric: {
      ...examples.metric,
      height: Number(examples.metric.height).toLocaleString(lang),
    },
  }))
  const input = data[system]
  const metric = system === "metric"
  const length = metric ? "m" : "ft",
    area = length + "²",
    liquid = metric ? "L" : "US gal"
  const result = estimate(input, room, lang)
  const rows = [
    ["paint", liquid],
    ["cans", "× " + input.size.trim() + " " + liquid],
    ["net", area],
    ["total", area],
  ] as const
  const copy = result.cans
    ? rows
        .map(([key, unit]) => m[key] + ": " + result[key] + " " + unit)
        .join("\n")
    : ""
  function field(key: Field, unit = "") {
    const error = result.errors[key]
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="flex-wrap gap-1 leading-snug">
          {m[key]}{" "}
          {unit && (
            <bdi dir="ltr" className="text-muted-foreground">
              ({unit})
            </bdi>
          )}
        </Label>
        <Input
          id={id + key}
          value={input[key]}
          className="h-11 min-w-0 md:text-base"
          dir="ltr"
          autoComplete="off"
          inputMode={key === "coats" ? "numeric" : "decimal"}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : undefined}
          onChange={(e) =>
            setData({
              ...data,
              [system]: { ...input, [key]: e.currentTarget.value },
            })
          }
        />
        {error && (
          <p
            role="alert"
            id={id + key + "error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.units}</span>
          <div
            role="group"
            aria-label={m.units}
            className="flex flex-wrap gap-1 rounded-lg bg-muted p-1"
          >
            {(["metric", "us"] as const).map((key) => (
              <Button
                type="button"
                key={key}
                size="sm"
                className="h-auto min-h-9 whitespace-normal"
                variant={key === system ? "default" : "ghost"}
                aria-pressed={key === system}
                onClick={() => setSystem(key)}
              >
                {m[key]}
              </Button>
            ))}
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{m.separate}</p>
        <div className="grid grid-cols-2 gap-2">
          {(["room", "area"] as const).map((key) => (
            <Button
              type="button"
              key={key}
              className="h-auto min-h-11 min-w-0 whitespace-normal"
              variant={key === mode ? "default" : "outline"}
              aria-pressed={key === mode}
              onClick={() => setMode(key)}
            >
              {m[key]}
            </Button>
          ))}
        </div>
        {room ? (
          <div className={fieldGrid}>
            {field("length", length)}
            {field("width", length)}
            {field("height", length)}
            {field("openings", area)}
          </div>
        ) : (
          field("net", area)
        )}
        <div className={fieldGrid + " border-t pt-4"}>
          {field("coats")}
          {field("coverage", area + "/" + liquid)}
        </div>
        {field("size", liquid)}
      </fieldset>
      <div className="grid min-w-0 gap-5 rounded-xl border bg-muted/30 p-4 sm:p-5">
        <dl aria-live="polite" className="grid gap-4 tabular-nums">
          {rows.map(([key, unit]) => (
            <div
              key={key}
              className={
                key === "paint"
                  ? "grid gap-2"
                  : "flex flex-wrap items-center justify-between gap-2 border-t pt-4"
              }
            >
              <dt className="font-medium">{m[key]}</dt>
              <dd
                dir="ltr"
                className={
                  key === "paint"
                    ? "text-3xl font-semibold sm:text-4xl"
                    : "text-xl font-semibold"
                }
              >
                {result[key] ? result[key] + " " + unit : "—"}
              </dd>
            </div>
          ))}
        </dl>
        <ToolCopyButton
          className="h-auto min-h-10 max-w-full justify-self-start whitespace-normal"
          variant="default"
          key={copy}
          value={copy}
          disabled={!ready}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </div>
    </div>
  )
}
