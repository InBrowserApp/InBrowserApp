import { useMemo, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import {
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { ChevronDown } from "@workspace/ui/icons"
import { meetingEnd } from "../overlap"
import { zoneName, type CityNames } from "@workspace/ui/lib/time-zone-options"
import type catalog from "../messages/en.json"

const pageSize = 6

function timeFormatter(lang: string, timeZone: string) {
  return new Intl.DateTimeFormat(lang, {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
  })
}

function offsetFormatter(timeZone: string) {
  return new Intl.DateTimeFormat("en", {
    timeZone,
    timeZoneName: "shortOffset",
  })
}

function offsetAt(formatter: Intl.DateTimeFormat, instant: number) {
  return formatter
    .formatToParts(instant)
    .find(({ type }) => type === "timeZoneName")?.value
}

type ClockLabel = { value: string; offset?: string }

function Clock({ value, offset }: ClockLabel) {
  return (
    <span>
      <bdi>{value}</bdi>
      {offset && (
        <>
          {" "}
          <bdi dir="ltr">{offset}</bdi>
        </>
      )}
    </span>
  )
}

function copyClock({ value, offset }: ClockLabel) {
  return offset ? `${value} ${offset}` : value
}

function localTimes(lang: string, zone: string, start: number, end: number) {
  const calendar = new Intl.DateTimeFormat(lang, {
    timeZone: zone,
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  })
  const clock = timeFormatter(lang, zone)
  const offsets = offsetFormatter(zone)
  const date = calendar.format(start)
  const endDate = calendar.format(end)
  const startOffset = offsetAt(offsets, start)
  const endOffset = offsetAt(offsets, end)
  return {
    date,
    from: {
      value: clock.format(start),
      offset: startOffset === endOffset ? undefined : startOffset,
    },
    to: {
      value: (endDate === date ? "" : endDate + ", ") + clock.format(end),
      offset: endOffset,
    },
  }
}

export function Results({
  lang,
  starts,
  zones,
  cityNames,
  duration,
  message,
  messages: m,
}: {
  lang: string
  starts: readonly number[]
  zones: readonly string[]
  cityNames: CityNames
  duration: number
  message: string
  messages: typeof catalog
}) {
  const [choice, setChoice] = useState<number>()
  const [visible, setVisible] = useState(pageSize)
  const start =
    choice !== undefined && starts.includes(choice) ? choice : starts[0]
  const anchor = zones[0]!
  const { clock, offsets, commonOffset } = useMemo(() => {
    const here = offsetFormatter(anchor)
    const offsets = new Map(starts.map((time) => [time, offsetAt(here, time)]))
    const distinct = new Set(offsets.values())
    return {
      clock: timeFormatter(lang, anchor),
      offsets,
      commonOffset:
        distinct.size === 1 ? distinct.values().next().value : undefined,
    }
  }, [lang, anchor, starts])
  const local =
    start === undefined
      ? []
      : zones.map((zone) => ({
          name: zoneName(zone, cityNames),
          ...localTimes(lang, zone, start, meetingEnd(start, duration)),
        }))
  const copy = local
    .map(
      ({ name, date, from, to }) =>
        `${name}, ${date}, ${copyClock(from)} – ${copyClock(to)}`
    )
    .join("\n")

  return (
    <ToolPanelCard>
      <CardHeader>
        <CardTitle>
          <h2>{m.suggestions}</h2>
        </CardTitle>
        {start !== undefined && (
          <CardDescription>
            <bdi>{zoneName(anchor, cityNames)}</bdi>
            {commonOffset && (
              <>
                {" "}
                · <bdi dir="ltr">{commonOffset}</bdi>
              </>
            )}
          </CardDescription>
        )}
      </CardHeader>
      <ToolPanelCardContent className="gap-4">
        <div
          role="status"
          className={message ? "text-sm text-muted-foreground" : "sr-only"}
        >
          {message ||
            (starts.length
              ? `${m.suggestions} ${starts.length.toLocaleString(lang)}`
              : "")}
        </div>
        {start !== undefined && (
          <>
            <ul className="flex flex-wrap gap-2" aria-label={m.suggestions}>
              {starts.slice(0, visible).map((time) => (
                <li key={time}>
                  <Button
                    type="button"
                    variant={start === time ? "default" : "outline"}
                    aria-pressed={start === time}
                    size="sm"
                    className="min-h-10"
                    onClick={() => setChoice(time)}
                  >
                    <Clock
                      value={clock.format(time)}
                      offset={commonOffset ? undefined : offsets.get(time)}
                    />
                  </Button>
                </li>
              ))}
            </ul>
            {starts.length > visible && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="self-start"
                onClick={() => setVisible((count) => count + pageSize)}
              >
                <ChevronDown aria-hidden="true" data-icon="inline-start" />
                {m.more}
              </Button>
            )}
            <div className="space-y-2 border-t pt-4">
              <h3 className="font-medium">{m.localTimes}</h3>
              <dl className="divide-y rounded-lg border">
                {local.map(({ name, date, from, to }, index) => (
                  <div key={index} className="px-3 py-2">
                    <dt className="text-sm font-medium">
                      <bdi>{name}</bdi>
                    </dt>
                    <dd className="mt-0.5 text-sm text-muted-foreground">
                      <bdi>{date}</bdi>
                    </dd>
                    <dd className="mt-0.5 text-sm font-medium wrap-anywhere">
                      <Clock {...from} />
                      {" – "}
                      <Clock {...to} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <ToolCopyButton
              key={copy}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.copyFailed}
              className="h-auto min-h-10 self-start whitespace-normal"
            />
          </>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
