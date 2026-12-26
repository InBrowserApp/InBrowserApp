import { useState, useId, useRef, useEffect } from "react"
import { normalizePair } from "@workspace/ui/lib/coordinate-pair"
import { BearingCompass } from "@workspace/ui/components/tool/bearing-compass"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, MapPin } from "@workspace/ui/icons"
import { calculate, meters, type Unit, type Values } from "./destination"
import type english from "./messages/en.json"
export type Messages = typeof english

const example: Values = {
  from: "51.5074, -0.1278",
  bearing: "65",
  distance: "125",
  unit: "km",
}
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"

export default function DestinationPointCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [values, set] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const direction = useRef<HTMLInputElement>(null)
  const id = useId()
  const { errors, result } = calculate(values)
  const empty = !values.from && !values.distance && !values.bearing
  const messages = {
    from: m.invalid,
    bearing: m.badAngle,
    distance: m.badDistance,
  }
  const hints = { from: m.hint, bearing: m.north, distance: "" }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {(["from", "bearing", "distance"] as const).map((k) => {
          const note = errors[k] ? messages[k] : hints[k]
          return (
            <div key={k} className="grid min-w-0 gap-1.5">
              <label className="text-sm font-medium" htmlFor={id + k}>
                {m[k]}
                {k === "bearing" && " (°)"}
              </label>
              <div className="flex min-w-0 gap-2">
                <Input
                  id={id + k}
                  ref={
                    k === "from"
                      ? first
                      : k === "bearing"
                        ? direction
                        : undefined
                  }
                  value={values[k]}
                  dir="ltr"
                  inputMode={k === "from" ? "text" : "decimal"}
                  className="h-11 min-w-0 tabular-nums md:text-base"
                  autoComplete="off"
                  spellCheck={false}
                  placeholder={example[k]}
                  aria-invalid={errors[k]}
                  aria-describedby={note ? id + k + "note" : undefined}
                  onChange={(e) =>
                    set({ ...values, [k]: normalizePair(e.target.value) })
                  }
                />
                {k === "distance" && (
                  <select
                    dir="ltr"
                    aria-label={m.unit}
                    className="h-11 w-24 shrink-0 rounded-md border border-input bg-background px-3 text-base dark:scheme-dark"
                    value={values.unit}
                    onChange={(e) =>
                      set({ ...values, unit: e.target.value as Unit })
                    }
                  >
                    {Object.keys(meters).map((u) => (
                      <option key={u}>{u}</option>
                    ))}
                  </select>
                )}
              </div>
              {note && (
                <p
                  role={errors[k] ? "alert" : undefined}
                  id={id + k + "note"}
                  className={
                    errors[k]
                      ? "text-sm text-destructive"
                      : "text-sm text-muted-foreground"
                  }
                >
                  {note}
                </p>
              )}
            </div>
          )
        })}
        <Button
          variant="outline"
          className={button + " justify-self-start"}
          onClick={() => {
            set(
              empty
                ? example
                : { ...values, from: "", bearing: "", distance: "" }
            )
            first.current?.focus()
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </fieldset>
      <section className={panel}>
        <h2 className="font-medium">{m.to}</h2>
        {result ? (
          <>
            <output
              aria-label={m.to}
              className="text-2xl font-semibold tabular-nums"
            >
              <bdi dir="ltr">{result.pair}</bdi>
            </output>
            <div className="grid grid-cols-[minmax(0,9rem)_1fr] items-center gap-2 border-y py-3">
              <BearingCompass angle={result.bearing} />
              <dl className="grid gap-3">
                <div>
                  <dt className="text-sm text-muted-foreground">{m.bearing}</dt>
                  <dd className="font-semibold">
                    <bdi dir="ltr">
                      {result.bearing.toLocaleString(lang, {
                        maximumFractionDigits: 7,
                      })}
                      °
                    </bdi>
                  </dd>
                </div>
                {result.arrival !== null && (
                  <div>
                    <dt className="text-sm text-muted-foreground">
                      {m.arrival}
                    </dt>
                    <dd className="font-semibold">
                      <bdi dir="ltr">
                        {result.arrival.toLocaleString(lang)}°
                      </bdi>
                    </dd>
                  </div>
                )}
              </dl>
            </div>
            <div className="flex flex-wrap gap-2">
              <ToolCopyButton
                key={result.pair}
                value={result.pair}
                disabled={!ready}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
                className={button}
                variant="default"
                size="default"
              />
              <Button
                variant="outline"
                className={button}
                disabled={!ready}
                onClick={() => {
                  set({ ...values, from: result.pair, bearing: "" })
                  direction.current?.focus()
                }}
              >
                <MapPin />
                {m.next}
              </Button>
            </div>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </section>
    </div>
  )
}
