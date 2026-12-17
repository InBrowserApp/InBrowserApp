import { useEffect, useId, useMemo, useRef, useState } from "react"
import { parseISODateInput } from "@workspace/calendar-date"
import { getSupportedTimeZones } from "@workspace/calendar-date/time-zone"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader, CardTitle } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { X } from "@workspace/ui/icons"
import { Results } from "./components/results"
import { ZonePicker } from "@workspace/ui/components/tool/time-zone-picker"
import { dateInZone, findMeetingStarts, readClock, type Hours } from "./overlap"
import {
  buildZoneOptions,
  zoneName,
  type CityNames,
} from "@workspace/ui/lib/time-zone-options"
import type catalog from "./messages/en.json"

type Location = { id: number; zone: string; start: string; end: string }
const initialZone = "America/New_York"
const lengths = [15, 30, 45, 60, 90, 120]

function location(id: number, zone: string): Location {
  return { id, zone, start: "09:00", end: "17:00" }
}

function toHours({ zone, start, end }: Location): Hours | null {
  const from = readClock(start)
  const to = readClock(end)
  return from === null || to === null || from === to
    ? null
    : { zone, start: from, end: to }
}

export default function Client({
  lang,
  messages: m,
  cityNames,
}: {
  lang: string
  messages: typeof catalog
  cityNames: CityNames
}) {
  const id = useId()
  const nextId = useRef(2)
  const addButton = useRef<HTMLButtonElement>(null)
  const [date, setDate] = useState("")
  const [duration, setDuration] = useState(30)
  const [locations, setLocations] = useState([
    location(0, initialZone),
    location(1, "Europe/London"),
  ])
  const [zoneIds, setZoneIds] = useState<string[]>([
    initialZone,
    "Europe/London",
  ])
  useEffect(() => {
    setDate(dateInZone(Date.now(), initialZone))
    setZoneIds(getSupportedTimeZones())
  }, [])

  const zoneOptions = useMemo(
    () => buildZoneOptions(zoneIds, cityNames),
    [zoneIds, cityNames]
  )
  const { starts, message } = useMemo(() => {
    const day = parseISODateInput(date)
    if (!day) return { starts: [], message: "" }
    const [anchor, ...others] = locations.map(toHours)
    if (!anchor || !others.every((value) => value !== null)) {
      return { starts: [], message: m.invalidHours }
    }
    const starts = findMeetingStarts(day, duration, [anchor, ...others])
    return { starts, message: starts.length ? "" : m.noOverlap }
  }, [date, duration, locations, m.invalidHours, m.noOverlap])
  const number = useMemo(() => new Intl.NumberFormat(lang), [lang])
  const [dateBefore, dateAfter] = m.dateZone.split("{zone}")

  function update(locationId: number, change: Partial<Omit<Location, "id">>) {
    setLocations((current) =>
      current.map((row) =>
        row.id === locationId ? { ...row, ...change } : row
      )
    )
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <ToolPanelCard>
        <CardHeader>
          <CardTitle>
            <h2>{m.zones}</h2>
          </CardTitle>
        </CardHeader>
        <ToolPanelCardContent className="gap-4">
          <div className="grid gap-3 min-[360px]:grid-cols-2">
            <div className="grid min-w-0 gap-2">
              <Label htmlFor={`${id}-date`}>{m.date}</Label>
              <Input
                type="date"
                id={`${id}-date`}
                aria-describedby={`${id}-date-zone`}
                className="h-10 min-w-0 dark:[color-scheme:dark]"
                value={date}
                onChange={(event) => setDate(event.target.value)}
              />
              <p
                id={`${id}-date-zone`}
                className="text-xs text-muted-foreground"
              >
                {dateBefore}
                <bdi>{zoneName(locations[0]!.zone, cityNames)}</bdi>
                {dateAfter}
              </p>
            </div>
            <div className="grid min-w-0 content-start gap-2">
              <Label className="wrap-anywhere" htmlFor={`${id}-duration`}>
                {m.duration}
              </Label>
              <select
                id={`${id}-duration`}
                className="h-10 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
                value={duration}
                onChange={(event) => setDuration(Number(event.target.value))}
              >
                {lengths.map((length) => (
                  <option key={length} value={length}>
                    {m.minutes.replace("{count}", number.format(length))}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid gap-3 border-t pt-4">
            {locations.map((row) => (
              <fieldset
                key={row.id}
                aria-label={zoneName(row.zone, cityNames)}
                className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-end gap-2.5 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_auto]"
              >
                <div className="col-span-2 col-start-1 row-start-1 grid min-w-0 gap-1.5 sm:col-span-1">
                  <span className="text-xs font-medium">{m.zone}</span>
                  <ZonePicker
                    zone={row.zone}
                    options={zoneOptions}
                    messages={m}
                    onChange={(zone) => update(row.id, { zone })}
                  />
                </div>
                {(["start", "end"] as const).map((field) => (
                  <div
                    key={field}
                    className={
                      field === "start"
                        ? "col-start-1 row-start-2 grid min-w-0 gap-1.5 sm:col-start-2 sm:row-start-1"
                        : "col-start-2 row-start-2 grid min-w-0 gap-1.5 sm:col-start-3 sm:row-start-1"
                    }
                  >
                    <Label
                      className="text-xs"
                      htmlFor={`${id}-${row.id}-${field}`}
                    >
                      {field === "start" ? m.workStart : m.workEnd}
                    </Label>
                    <Input
                      id={`${id}-${row.id}-${field}`}
                      type="time"
                      value={row[field]}
                      aria-invalid={!toHours(row)}
                      className="h-10 min-w-0 dark:[color-scheme:dark]"
                      onChange={(event) =>
                        update(row.id, { [field]: event.target.value })
                      }
                    />
                  </div>
                ))}
                {locations.length > 2 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="col-start-3 row-start-1 size-10 shrink-0 sm:col-start-4"
                    aria-label={m.removeZone.replace("{zone}", () =>
                      zoneName(row.zone, cityNames)
                    )}
                    onClick={(event) => {
                      setLocations((current) =>
                        current.filter((item) => item.id !== row.id)
                      )
                      if (event.detail === 0)
                        requestAnimationFrame(() => addButton.current?.focus())
                    }}
                  >
                    <X aria-hidden="true" />
                  </Button>
                )}
              </fieldset>
            ))}
          </div>
          <ZonePicker
            buttonRef={addButton}
            options={zoneOptions}
            messages={m}
            onChange={(zone) => {
              const row = location(nextId.current++, zone)
              setLocations((current) => [...current, row])
            }}
          />
        </ToolPanelCardContent>
      </ToolPanelCard>
      <Results
        lang={lang}
        starts={starts}
        zones={locations.map(({ zone }) => zone)}
        cityNames={cityNames}
        duration={duration}
        message={message}
        messages={m}
      />
    </div>
  )
}
