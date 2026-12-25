import { useEffect, useId, useMemo, useState } from "react"
import {
  formatOffsetLabel,
  getSupportedTimeZones,
  getTimeZoneOffsetMs,
} from "@workspace/calendar-date/time-zone"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { ZonePicker } from "@workspace/ui/components/tool/time-zone-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  buildZoneOptions,
  zoneName,
  type CityNames,
} from "@workspace/ui/lib/time-zone-options"
import { clockValue, formats, instants, relative, styles } from "./core/time"
import type english from "./messages/en.json"

function Relative({ ms, lang }: { ms: number; lang: string }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])
  return relative(ms, now, lang)
}

export default function Client({
  messages: m,
  lang,
  cityNames,
}: {
  messages: typeof english
  lang: string
  cityNames: CityNames
}) {
  const id = useId()
  const [local, setLocal] = useState("")
  const [zone, setZone] = useState("UTC")
  const [input, setInput] = useState("")
  const [chosen, setChosen] = useState<number>()
  function now(zoneId: string) {
    const time = Math.floor(Date.now() / 1000) * 1000
    setInput(clockValue(time, zoneId))
    setChosen(time)
  }
  useEffect(() => {
    const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone
    setLocal(localZone)
    setZone(localZone)
    now(localZone)
  }, [])
  const options = useMemo(
    () =>
      buildZoneOptions(
        local ? [local, ...getSupportedTimeZones()] : ["UTC"],
        cityNames
      ),
    [local, cityNames]
  )
  const times = instants(input, zone)
  const ms = times?.length === 1 ? times[0] : chosen
  const error = times === null ? m.invalid : !times.length ? m.gap : null
  return (
    <div className="grid min-w-0 gap-5 [overflow-wrap:anywhere]">
      <fieldset
        disabled={!local}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5 md:grid-cols-[1fr_1fr_auto] md:items-end"
      >
        <div className="grid min-w-0 gap-2">
          <Label htmlFor={id}>{m.when}</Label>
          <Input
            id={id}
            type="datetime-local"
            step={1}
            min="1970-01-01T00:00"
            max="9999-12-31T23:59:59"
            value={input}
            dir="ltr"
            className="h-10 min-w-0 scheme-light dark:scheme-dark"
            aria-invalid={!!local && !!error}
            aria-describedby={local && error ? id + "error" : undefined}
            onChange={(e) => {
              setInput(e.target.value)
              setChosen(undefined)
            }}
          />
        </div>
        <div className="grid min-w-0 gap-2">
          <span className="text-sm font-medium">{m.zone}</span>
          <ZonePicker
            messages={m}
            options={options}
            zone={zone}
            onChange={(z) => {
              if (z === zone) return
              setZone(z)
              setChosen(undefined)
            }}
          />
        </div>
        <Button className="h-10" variant="outline" onClick={() => now(zone)}>
          {m.now}
        </Button>
      </fieldset>
      {local && error && (
        <p role="alert" id={id + "error"} className="text-sm text-destructive">
          {error}
        </p>
      )}
      {times && times.length > 1 && (
        <fieldset className="flex flex-wrap gap-3">
          <legend className="mb-2 text-sm">{m.repeat}</legend>
          {times.map((time) => (
            <label key={time} className="flex min-h-10 items-center gap-2">
              <input
                type="radio"
                name={id}
                checked={ms === time}
                onChange={() => setChosen(time)}
              />
              <bdi dir="ltr">
                {formatOffsetLabel(getTimeZoneOffsetMs(time, zone))}
              </bdi>
            </label>
          ))}
        </fieldset>
      )}
      {ms !== undefined && (
        <section className="grid min-w-0 gap-3">
          <h2 className="font-medium">
            {m.preview} · <bdi>{zoneName(local, cityNames)}</bdi>
          </h2>
          <ul className="divide-y rounded-xl border bg-card">
            {styles.map((style) => {
              const tag = "<t:" + ms / 1000 + ":" + style + ">"
              const format = formats[style]
              return (
                <li
                  key={tag}
                  className="grid min-w-0 grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 px-3 py-2 sm:grid-cols-[1fr_13rem_auto] sm:px-4"
                >
                  <span className="min-w-0">
                    <span className="block text-sm text-muted-foreground">
                      {m.styles[style]}
                    </span>
                    {format ? (
                      new Date(ms).toLocaleString(lang, {
                        ...format,
                        calendar: "gregory",
                      })
                    ) : (
                      <Relative ms={ms} lang={lang} />
                    )}
                  </span>
                  <code
                    dir="ltr"
                    className="col-start-1 row-start-2 text-sm text-muted-foreground sm:col-start-2 sm:row-start-1"
                  >
                    {tag}
                  </code>
                  <ToolCopyButton
                    size="icon-sm"
                    className="col-start-2 row-span-2 row-start-1 size-10 sm:col-start-3 sm:row-span-1"
                    value={tag}
                    copyLabel={m.copy}
                    copiedLabel={m.copied}
                    failedLabel={m.failed}
                    ariaLabel={m.copy + " " + m.tag + " · " + m.styles[style]}
                  />
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </div>
  )
}
