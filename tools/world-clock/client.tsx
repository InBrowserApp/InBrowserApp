import { useEffect, useState, useRef, useId } from "react"
import { getSupportedTimeZones } from "@workspace/calendar-date/time-zone"
import { Button } from "@workspace/ui/components/ui/button"
import { Switch } from "@workspace/ui/components/ui/switch"
import { Label } from "@workspace/ui/components/ui/label"
import { X } from "@workspace/ui/icons"
import { ZonePicker } from "@workspace/ui/components/tool/time-zone-picker"
import { useLocalTime } from "@workspace/ui/lib/use-local-time"
import {
  buildZoneOptions,
  zoneName,
  type CityNames,
  type ZoneOption,
} from "@workspace/ui/lib/time-zone-options"
import {
  clock,
  readPreferences,
  storageKey,
  type Preferences,
} from "./core/world"
import type catalog from "./messages/en.json"

export default function Client({
  lang,
  messages: m,
  cityNames,
}: {
  lang: string
  messages: typeof catalog
  cityNames: CityNames
}) {
  const now = useLocalTime(false)
  const [options, setOptions] = useState<ZoneOption[]>([])
  const [preferences, setPreferences] = useState<Preferences>()
  const [warning, setWarning] = useState(false)
  const add = useRef<HTMLButtonElement>(null)
  const id = useId()
  useEffect(() => {
    const zones = buildZoneOptions(
      getSupportedTimeZones().filter(
        (z) => z === "UTC" || (z.includes("/") && !z.startsWith("Etc/"))
      ),
      cityNames
    )
    setOptions(zones)
    setPreferences(
      readPreferences(zones, Intl.DateTimeFormat().resolvedOptions().timeZone)
    )
  }, [cityNames])

  function save(next: Preferences) {
    setPreferences(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      setWarning(false)
    } catch {
      setWarning(true)
    }
  }
  if (!now || !preferences) return <div className="min-h-80" />
  const { zones, hours } = preferences
  const local = Intl.DateTimeFormat().resolvedOptions().timeZone
  const here = clock(now, local, lang, hours)
  const available = options.filter(
    (option) => !zones.includes(option.identifier)
  )
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-muted/40 p-4">
        <div className="grid gap-1">
          <h2 className="text-sm font-medium">
            {m.local} · <bdi>{zoneName(local, cityNames)}</bdi>
          </h2>
          <bdi className="justify-self-start text-4xl font-semibold tabular-nums">
            {here.time}
          </bdi>
          <div className="text-sm text-muted-foreground">
            {here.date} · <bdi dir="ltr">{here.offset}</bdi>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Switch
              dir="ltr"
              id={id}
              checked={hours}
              onCheckedChange={(hours) => save({ zones, hours })}
            />
            <Label htmlFor={id}>{m.hours}</Label>
          </div>
          <ZonePicker
            buttonRef={add}
            options={available}
            messages={m}
            onChange={(value) => {
              const option = available.find((item) => item.value === value)!
              save({ zones: [option.identifier, ...zones], hours })
            }}
          />
        </div>
      </div>
      {warning && (
        <p role="status" className="text-sm text-destructive">
          {m.notSaved}
        </p>
      )}
      <p className="text-sm text-muted-foreground">
        {zones.length ? m.difference : m.empty}
      </p>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {zones.map((zone) => {
          const { name, value } = options.find(
            (item) => item.identifier === zone
          )!
          const { time, date, offset, difference } = clock(
            now,
            value,
            lang,
            hours
          )
          return (
            <li
              key={zone}
              className="grid min-w-0 gap-2 rounded-xl border bg-card p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-semibold" title={zone}>
                  <bdi>{name}</bdi>
                </h3>
                <Button
                  variant="ghost"
                  size="icon"
                  className="-my-1 -me-1 size-10 shrink-0 text-muted-foreground"
                  aria-label={m.removeZone.replace("{zone}", name)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && event.repeat)
                      event.preventDefault()
                  }}
                  onClick={(event) => {
                    const row = event.currentTarget.closest("li")!
                    const adjacent =
                      row.nextElementSibling ?? row.previousElementSibling
                    const focus =
                      adjacent?.querySelector("button") ?? add.current
                    save({ zones: zones.filter((z) => z !== zone), hours })
                    focus?.focus()
                  }}
                >
                  <X aria-hidden="true" />
                </Button>
              </div>
              <bdi className="justify-self-start text-3xl font-semibold tabular-nums">
                {time}
              </bdi>
              <div className="text-sm">{date}</div>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-sm tabular-nums">
                <bdi dir="ltr" className="text-muted-foreground">
                  {offset}
                </bdi>
                <bdi
                  className="rounded-md bg-muted px-2 py-1 font-medium"
                  dir={difference ? "ltr" : "auto"}
                >
                  {difference || m.same}
                </bdi>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
