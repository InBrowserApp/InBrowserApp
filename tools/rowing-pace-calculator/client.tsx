import { useState, useEffect, useId } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { calculate, type Clock, type Entry } from "./pace"
import type english from "./messages/en.json"
export type Messages = typeof english
const blank = { minutes: "", seconds: "" }
const example: Entry = {
  source: "time",
  fields: { minutes: "7", seconds: "20" },
}
const action = "h-auto min-h-10 whitespace-normal"
function duration({ minutes, seconds }: Clock) {
  return seconds.startsWith("<")
    ? seconds + " s"
    : minutes + ":" + seconds.padStart(4, "0")
}

export default function RowingPaceCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [distance, setDistance] = useState("2000")
  const [entry, setEntry] = useState<Entry>(example)
  const { result, distanceError, invalid, minutesError, secondsError } =
    calculate(distance, entry, lang)
  const error = invalid
    ? entry.source === "power"
      ? m.powerError
      : m.timeError
    : ""
  const row = (label: string, value: string) =>
    label +
    ": " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const copy = result
    ? [
        row(m.distance, String(result.metres)),
        row(m.time, duration(result.time)),
        row(m.split, duration(result.split)),
        row(m.power, result.power),
      ].join("\n")
    : ""
  function field(
    key: string,
    label: string,
    value: string,
    update: (v: string) => void,
    whole: boolean,
    bad: boolean
  ) {
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + key} className="block leading-snug">
          {label}
        </Label>
        <Input
          id={id + key}
          dir="ltr"
          autoComplete="off"
          inputMode={whole ? "numeric" : "decimal"}
          className="h-11 tabular-nums md:text-base"
          value={value}
          onChange={(e) => update(e.target.value)}
          aria-invalid={bad}
          aria-describedby={
            id +
            (bad ? (key === "distance" ? "distanceError" : "error") : "hint")
          }
        />
      </div>
    )
  }
  function time(source: "time" | "split") {
    const fields =
      entry.source === source ? entry.fields : (result?.[source] ?? blank)
    const editable =
      entry.source !== source && fields.seconds.startsWith("<") ? blank : fields
    return (
      <fieldset className="min-w-0">
        <legend className="mb-2 font-medium">{m[source]}</legend>
        <div className="grid grid-cols-2 items-end gap-2">
          {(["minutes", "seconds"] as const).map((part) => (
            <div key={part}>
              {field(
                source + part,
                m[part],
                fields[part],
                (v) => setEntry({ source, fields: { ...editable, [part]: v } }),
                part === "minutes",
                entry.source === source &&
                  ((part === "minutes" ? minutesError : secondsError) ??
                    invalid)
              )}
            </div>
          ))}
        </div>
      </fieldset>
    )
  }
  const empty =
    !distance &&
    entry.source === "time" &&
    !entry.fields.minutes &&
    !entry.fields.seconds
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 rounded-xl border p-4 [overflow-wrap:anywhere] sm:p-5"
    >
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-32 flex-1 sm:max-w-52">
          {field(
            "distance",
            m.distance,
            distance,
            setDistance,
            true,
            distanceError
          )}
        </div>
        <div className="grid w-full grid-cols-5 gap-1 sm:w-auto sm:gap-2">
          {[500, 1000, 2000, 5000, 10000].map((d) => (
            <Button
              key={d}
              className="h-11 min-w-0 px-0 text-xs sm:px-3 sm:text-sm"
              dir="ltr"
              aria-label={d + " m"}
              variant={result?.metres === d ? "secondary" : "outline"}
              onClick={() => setDistance(String(d))}
            >
              {d}
              <span className="hidden sm:inline">m</span>
            </Button>
          ))}
        </div>
      </div>
      {distanceError && (
        <p
          id={id + "distanceError"}
          role="alert"
          className="text-sm text-destructive"
        >
          {m.distanceError}
        </p>
      )}
      <p id={id + "hint"} className="text-sm text-muted-foreground">
        {m.hint}
      </p>
      <div className="grid min-w-0 items-end gap-4 border-t pt-4 md:grid-cols-[2fr_2fr_1fr]">
        {time("time")}
        {time("split")}
        {field(
          "power",
          m.power,
          entry.source === "power" ? entry.watts : (result?.power ?? ""),
          (watts) => setEntry({ source: "power", watts }),
          false,
          invalid && entry.source === "power"
        )}
      </div>
      {error && (
        <p id={id + "error"} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <ToolCopyButton
          className={action}
          key={copy}
          value={copy}
          variant="default"
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
        <Button
          className={action}
          variant="outline"
          onClick={() => {
            setDistance("2000")
            setEntry(example)
          }}
        >
          {m.example}
        </Button>
        <Button
          className={action}
          variant="ghost"
          disabled={empty}
          onClick={() => {
            setDistance("")
            setEntry({ source: "time", fields: blank })
          }}
        >
          {m.clear}
        </Button>
      </div>
      <span role="status" className="sr-only">
        {copy}
      </span>
    </fieldset>
  )
}
