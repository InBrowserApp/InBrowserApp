import { useState, useRef, useId, useEffect } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ArrowLeftRight, BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate } from "./core/gravity"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 whitespace-normal"
export default function AbvCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const sg = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 3,
    maximumFractionDigits: 4,
    useGrouping: false,
  }).format
  const sample = { og: sg(1.05), fg: sg(1.01) }
  const [readings, set] = useState(sample)
  const { og, fg } = readings
  const { originalError, finalError, order, result } = calculate(og, fg, lang)
  const empty = !og.trim() && !fg.trim()
  function field(key: "og" | "fg", error: string) {
    return (
      <div className="grid min-w-0 content-start gap-1.5">
        <label className="text-sm font-medium" htmlFor={id + key}>
          {m[key]}
        </label>
        <Input
          ref={key === "og" ? first : undefined}
          id={id + key}
          inputMode="decimal"
          autoComplete="off"
          className="h-11 tabular-nums md:text-base"
          dir="ltr"
          value={readings[key]}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => set({ ...readings, [key]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "err" : id + "hint"}
        />
        {error && (
          <p
            id={id + key + "err"}
            role="alert"
            className="text-sm text-destructive"
          >
            {error}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.readings}</h2>
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              set(empty ? sample : { og: "", fg: "" })
              first.current?.focus()
              if (empty) queueMicrotask(() => first.current?.select())
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {field("og", originalError ? m.originalError : "")}
          {field("fg", finalError ? m.finalError : order ? m.order : "")}
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <Button
          className={action + " justify-self-start"}
          variant="outline"
          disabled={!og.trim() || !fg.trim()}
          onClick={() => set({ og: fg, fg: og })}
        >
          <ArrowLeftRight />
          {m.swap}
        </Button>
      </fieldset>
      <section className={panel} aria-live="polite" aria-atomic="true">
        <h2 className="font-semibold">{m.abv}</h2>
        {result ? (
          <>
            <div className="grid gap-1">
              <strong className="text-4xl font-semibold tabular-nums">
                <bdi>
                  {(result.abv / 100).toLocaleString(lang, {
                    style: "percent",
                    minimumFractionDigits: 2,
                  })}
                </bdi>
              </strong>
              <bdi dir="ltr" className="text-sm text-muted-foreground">
                ({sg(result.og)} − {sg(result.fg)}) ×{" "}
                {(131.25).toLocaleString(lang)}
              </bdi>
            </div>
            <div className={bar + " border-t pt-3"}>
              <span className="text-sm">{m.attenuation}</span>
              <strong className="font-semibold tabular-nums">
                {(result.attenuation / 100).toLocaleString(lang, {
                  style: "percent",
                  maximumFractionDigits: 1,
                })}
              </strong>
            </div>
            {result.fg < 1 && (
              <p className="text-sm text-muted-foreground">{m.above}</p>
            )}
            <p className="text-sm text-muted-foreground">{m.note}</p>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            {originalError || finalError || order ? "—" : m.empty}
          </p>
        )}
      </section>
    </div>
  )
}
