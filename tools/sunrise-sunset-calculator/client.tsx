import { useId, useState, useMemo } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { ZonePicker } from "@workspace/ui/components/tool/time-zone-picker"
import {
  buildZoneOptions,
  type CityNames,
  type ZoneOption,
} from "@workspace/ui/lib/time-zone-options"
import { useLocalTime } from "@workspace/ui/lib/use-local-time"
import {
  calculate,
  places,
  coordinate,
  spans,
  today,
  earliest,
  latest,
} from "./core/solar"
import type english from "./messages/en.json"

type Props = { lang: string; messages: typeof english; cityNames: CityNames }
export default function Client(props: Props) {
  const now = useLocalTime(false)
  return now ? (
    <Calculator {...props} now={now} />
  ) : (
    <div className="min-h-96" />
  )
}
function Calculator({
  lang,
  messages: m,
  cityNames,
  now,
}: Props & { now: Date }) {
  const id = useId()
  const options = useMemo(() => places(cityNames), [cityNames])
  const [city, setCity] = useState(() => {
    const local = Intl.DateTimeFormat().resolvedOptions().timeZone
    return (
      options.find((o) => o.value === local || o.identifier === local) ??
      options.find((o) => o.value === "Europe/London")!
    )
  })
  const [custom, setCustom] = useState(false)
  const zones = [...buildZoneOptions(["UTC"], cityNames), ...options]
  const [editing, setEditing] = useState<string>()
  const [draft, setDraft] = useState<{
    place: ZoneOption
    lat: string
    lon: string
  }>()
  const input = draft ?? {
    place: city,
    lat: String(city.lat),
    lon: String(city.lon),
  }
  const place = custom ? input.place : city
  const [selected, setSelected] = useState<string>()
  const zone = place.value
  const value = selected ?? today(zone, now)
  const periods = useMemo(() => spans(value, zone), [value, zone])
  const lat = custom ? coordinate(input.lat, 90) : city.lat
  const lon = custom ? coordinate(input.lon, 180) : city.lon
  const result = useMemo(
    () =>
      lat !== null && lon !== null && periods.length
        ? calculate(periods, lat, lon)
        : null,
    [periods, lat, lon]
  )
  const clock = new Intl.DateTimeFormat(lang, {
    timeZone: zone,
    hourCycle: "h23",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "shortOffset",
  })
  const rows = (["rise", "set", "dawn", "dusk"] as const).map((k) => ({
    label: m[k],
    time:
      result?.times[k]
        .map((t) => {
          // Keep the event on its local date and side of a clock change.
          const rounded = Math.round(t / 60000) * 60000
          return clock.format(
            periods.some((p) => p.end === rounded && t < rounded) ? t : rounded
          )
        })
        .join(" · ") || m.none,
  }))
  function unit(n: number, u: string) {
    return n.toLocaleString(lang, {
      style: "unit",
      unit: u,
      unitDisplay: "short",
    })
  }
  const duration = result
    ? unit(Math.floor(result.minutes / 60), "hour") +
      " " +
      unit(result.minutes % 60, "minute")
    : ""
  const position = lat + ", " + lon
  const copy = result
    ? [
        value + " · " + place.identifier,
        position,
        m.daylight + " · " + duration,
        ...rows.map((r) => r.label + " · " + r.time),
        ...(result.polar ? [m[result.polar]] : []),
        m.note,
      ].join("\n")
    : ""
  function field(key: "lat" | "lon", n: number | null) {
    const pending = editing === key && /^[+−-]?[.,٫]?$/.test(input[key].trim())
    const error = n === null && !pending
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + key}>{m[key]}</Label>
        <Input
          id={id + key}
          dir="ltr"
          autoComplete="off"
          onFocus={() => setEditing(key)}
          onBlur={() => setEditing(undefined)}
          value={input[key]}
          aria-invalid={error}
          aria-describedby={error ? id + key + "err" : undefined}
          className="h-11 md:text-base"
          onChange={(e) => setDraft({ ...input, [key]: e.target.value })}
        />
        {error && (
          <p
            role="alert"
            id={id + key + "err"}
            className="text-sm text-destructive"
          >
            {key === "lat" ? m.invalidLat : m.invalidLon}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4">
        <div className="grid grid-cols-2 gap-1 rounded-xl border bg-muted/50 p-1">
          {[false, true].map((mode) => (
            <Button
              key={String(mode)}
              variant={custom === mode ? "outline" : "ghost"}
              aria-pressed={custom === mode}
              className="h-auto min-h-11 min-w-0 whitespace-normal"
              onClick={() => setCustom(mode)}
            >
              {mode ? m.custom : m.city}
            </Button>
          ))}
        </div>
        <div className="grid min-w-0 gap-2">
          <span className="text-sm font-medium">
            {custom ? m.zone : m.city}
          </span>
          <ZonePicker
            zone={zone}
            options={custom ? zones : options}
            messages={custom ? m : { ...m, zone: m.city }}
            onChange={(v) => {
              if (custom)
                setDraft({ ...input, place: zones.find((o) => o.value === v)! })
              else setCity(options.find((o) => o.value === v)!)
            }}
          />
          <div className="flex flex-wrap items-baseline justify-between gap-1 text-sm text-muted-foreground">
            <bdi dir="ltr">{place.identifier}</bdi>
            {!custom && <bdi dir="ltr">{position}</bdi>}
          </div>
        </div>
        {custom && (
          <div className="grid min-w-0 gap-2">
            <div className="grid grid-cols-2 gap-3">
              {field("lat", lat)}
              {field("lon", lon)}
            </div>
            <p className="text-sm text-muted-foreground">{m.hint}</p>
          </div>
        )}
        <div className="grid min-w-0 gap-2">
          <Label htmlFor={id}>{m.date}</Label>
          <div className="flex min-w-0 flex-wrap gap-2">
            <Input
              type="date"
              id={id}
              value={value}
              onChange={(e) => setSelected(e.target.value)}
              min={earliest}
              max={latest}
              aria-invalid={!periods.length}
              aria-describedby={!periods.length ? id + "bad" : undefined}
              dir="ltr"
              className="h-11 min-w-0 flex-[1_1_10rem] md:text-base dark:scheme-dark"
            />
            <Button
              variant="outline"
              onClick={() => setSelected(undefined)}
              className="h-auto min-h-11 whitespace-normal"
            >
              {m.today}
            </Button>
          </div>
          {!periods.length && (
            <p
              id={id + "bad"}
              role="alert"
              className="text-sm text-destructive"
            >
              {m.invalidDate}
            </p>
          )}
        </div>
      </section>
      <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.daylight}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 whitespace-normal"
          />
        </div>
        <div className="grid gap-3 tabular-nums" aria-live="polite">
          <strong className="text-3xl">{duration || "—"}</strong>
          {result && (
            <>
              {result.polar && <p>{m[result.polar]}</p>}
              <dl className="divide-y">
                {rows.map(({ label, time }) => (
                  <div
                    key={label}
                    className="flex flex-wrap items-baseline justify-between gap-2 py-3"
                  >
                    <dt>{label}</dt>
                    <dd className="font-medium">
                      <bdi>{time}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
