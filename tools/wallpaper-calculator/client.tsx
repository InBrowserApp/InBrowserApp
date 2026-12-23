import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Button } from "@workspace/ui/components/ui/button"
import { estimate, examples, type Field } from "./core/wallpaper"
import type english from "./messages/en.json"
export type Messages = typeof english
const fieldGrid =
  "grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"

export default function WallpaperCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [system, setSystem] = useState<keyof typeof examples>("cm")
  const [mode, setMode] = useState<"wall" | "room">("wall")
  const room = mode === "room"
  const [data, setData] = useState(() => ({
    ...examples,
    in: {
      ...examples.in,
      rollWidth: Number(examples.in.rollWidth).toLocaleString(lang),
    },
  }))
  const input = data[system]
  const result = estimate(input, room, lang)
  const rows = [
    ["rolls", ""],
    ["strips", ""],
    ["cut", " " + system],
    ...(result.spacing ? ([["spacing", " " + system]] as const) : []),
    ["perRoll", ""],
  ] as const
  const copy = result.rolls
    ? rows.map(([key, unit]) => m[key] + ": " + result[key] + unit).join("\n")
    : ""
  function field(key: Field) {
    const error = result.errors[key]
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="flex-wrap gap-1 leading-snug">
          {m[key === "width" && room ? "roomWidth" : key]}{" "}
          <bdi dir="ltr" className="text-muted-foreground">
            ({system})
          </bdi>
        </Label>
        <Input
          id={id + key}
          value={input[key]}
          className="h-11 min-w-0 md:text-base"
          dir="ltr"
          autoComplete="off"
          inputMode="decimal"
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : undefined}
          onChange={(e) =>
            setData({
              ...data,
              [system]: {
                ...input,
                [key]: e.currentTarget.value.replace(/\p{Bidi_Control}/gu, ""),
              },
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
            {(["cm", "in"] as const).map((key) => (
              <Button
                type="button"
                key={key}
                size="sm"
                className="h-auto min-h-9 whitespace-normal"
                variant={key === system ? "default" : "ghost"}
                aria-pressed={key === system}
                onClick={() => setSystem(key)}
              >
                {key}
              </Button>
            ))}
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{m.separate}</p>
        <div className="grid grid-cols-2 gap-2">
          {(["wall", "room"] as const).map((key) => {
            const selected = mode === key
            return (
              <Button
                type="button"
                key={key}
                className="h-auto min-h-11 min-w-0 whitespace-normal"
                variant={selected ? "default" : "outline"}
                aria-pressed={selected}
                onClick={() => setMode(key)}
              >
                {m[key]}
              </Button>
            )
          })}
        </div>
        <div className={fieldGrid}>
          {field("width")}
          {room && field("length")}
          {field("height")}
        </div>
        <div className={fieldGrid + " border-t pt-4"}>
          {field("rollWidth")}
          {field("rollLength")}
          {field("trim")}
          {field("repeat")}
        </div>
        <p className="text-sm text-muted-foreground">{m.match}</p>
      </fieldset>
      <div className="grid min-w-0 gap-5 rounded-xl border bg-muted/30 p-4 sm:p-5">
        <dl aria-live="polite" className="grid gap-4 tabular-nums">
          {rows.map(([key, unit]) => (
            <div
              key={key}
              className={
                key === "rolls"
                  ? "grid gap-2"
                  : "flex flex-wrap items-center justify-between gap-2 border-t pt-4"
              }
            >
              <dt className="font-medium">{m[key]}</dt>
              <dd
                dir="ltr"
                className={
                  key === "rolls"
                    ? "text-3xl font-semibold sm:text-4xl"
                    : "text-xl font-semibold"
                }
              >
                {result[key] ? result[key] + unit : "—"}
              </dd>
            </div>
          ))}
        </dl>
        {result.short && (
          <p role="alert" className="text-sm text-destructive">
            {m.short}
          </p>
        )}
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
