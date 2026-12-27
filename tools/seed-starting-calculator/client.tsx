import { useState, useEffect, useId } from "react"
import { MAX_ISO_DATE, toISODate } from "@workspace/calendar-date"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Download } from "@workspace/ui/icons"
import { calculate, initial, calendar, type Input as Values } from "./schedule"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const button = "min-h-10 h-auto whitespace-normal max-w-full"
export default function SeedStartingCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, set] = useState(initial)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => setReady(true), [])
  function update(values: Partial<Values>) {
    set((current) => ({ ...current, ...values }))
    setFailed(false)
  }
  const { events, errors } = calculate(input, lang)
  const format = new Intl.DateTimeFormat(lang, {
    calendar: "gregory",
    timeZone: "UTC",
    dateStyle: "long",
  }).format
  const copy = [
    input.crop.trim(),
    ...(events ?? []).map(({ label, date }) => m[label] + ": " + format(date)),
  ]
    .filter(Boolean)
    .join("\n")
  function field(key: Exclude<keyof Values, "timing">, hint?: string) {
    const error = key === "crop" ? undefined : errors[key]
    const help = error ? m[error] : hint
    return (
      <div className="grid min-w-0 content-start gap-1.5">
        <label htmlFor={id + key} className="self-end text-sm font-medium">
          {m[key]}
        </label>
        <Input
          id={id + key}
          className="h-11 min-w-0 md:text-base dark:scheme-dark"
          autoComplete="off"
          dir={key === "crop" ? "auto" : "ltr"}
          {...(key === "date"
            ? { type: "date", min: "1000-01-01", max: MAX_ISO_DATE }
            : key === "crop"
              ? { maxLength: 100 }
              : { inputMode: "numeric" as const })}
          value={input[key]}
          onFocus={
            key === "date" || key === "crop"
              ? undefined
              : (e) => e.currentTarget.select()
          }
          onChange={(e) => update({ [key]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={help ? id + key + "help" : undefined}
        />
        {help && (
          <p
            id={id + key + "help"}
            className={
              error
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
            role={error ? "alert" : undefined}
          >
            {help}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        {field("date", m.hint)}
        <div className="flex flex-wrap items-start gap-3">
          <label className="grid min-w-0 grow basis-56 gap-1.5 text-sm font-medium">
            {m.timing}
            <select
              className="h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
              value={input.timing}
              onChange={(e) =>
                update({ timing: e.target.value as Values["timing"] })
              }
            >
              {(["same", "before", "after"] as const).map((k) => (
                <option key={k} value={k}>
                  {m[k]}
                </option>
              ))}
            </select>
          </label>
          {input.timing !== "same" && (
            <div className="min-w-0 grow basis-20">{field("offset")}</div>
          )}
        </div>
        <fieldset className="grid min-w-0 gap-2 border-t pt-3">
          <legend className="text-sm font-semibold">{m.weeks}</legend>
          <div className="grid grid-cols-2 gap-x-3 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
            {field("min")}
            {field("max")}
          </div>
          <p className="text-sm text-muted-foreground">{m.packet}</p>
        </fieldset>
        {field("days", m.included)}
        {field("crop")}
        <div className="flex flex-wrap gap-2">
          <Button
            className={button}
            variant="outline"
            onClick={() =>
              update({
                ...initial,
                date: new Date().getFullYear() + 1 + "-05-01",
                timing: "after",
              })
            }
          >
            {m.example}
          </Button>
          <Button
            className={button}
            variant="ghost"
            onClick={() =>
              update({ ...initial, offset: "", min: "", max: "", days: "" })
            }
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <h2 className="font-semibold">{m.schedule}</h2>
        <div role="status">
          {events ? (
            <dl className="grid gap-4">
              {events.map(({ label, date }) => (
                <div key={label} className="grid gap-1 border-b pb-3">
                  <dt className="text-sm text-muted-foreground">{m[label]}</dt>
                  <dd className="text-xl font-semibold">
                    <time dateTime={toISODate(date)}>{format(date)}</time>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          )}
        </div>
        {events && (
          <>
            <p className="text-sm text-muted-foreground">{m.weather}</p>
            <div className="flex flex-wrap gap-2">
              <ToolCopyButton
                key={copy}
                className={button}
                variant="outline"
                value={copy}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
              <Button
                className={button}
                onClick={async () => {
                  setFailed(false)
                  try {
                    const data = await calendar(events, m, input.crop)
                    downloadBlob(
                      new Blob([data], { type: "text/calendar;charset=utf-8" }),
                      "seed-starting.ics"
                    )
                  } catch {
                    setFailed(true)
                  }
                }}
              >
                <Download />
                {m.download}
              </Button>
            </div>
            {failed && (
              <p role="alert" className="text-sm text-destructive">
                {m.downloadError}
              </p>
            )}
          </>
        )}
      </section>
    </div>
  )
}
