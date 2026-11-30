import { useMemo, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { CardHeader, CardTitle } from "@workspace/ui/components/ui/card"
import { ChevronDown } from "@workspace/ui/icons"
import { meetingEnd } from "../overlap"
import { zoneName, type CityNames } from "../zones"
import type catalog from "../messages/en.json"

const pageSize = 6

function timeFormatter(lang: string, timeZone: string) {
  return new Intl.DateTimeFormat(lang, {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "shortOffset",
  })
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
  const date = calendar.format(start)
  const endDate = calendar.format(end)
  const range = `${clock.format(start)} – ${endDate === date ? "" : endDate + ", "}${clock.format(end)}`
  return { date, range }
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
  const clock = useMemo(() => timeFormatter(lang, anchor), [lang, anchor])
  const local =
    start === undefined
      ? []
      : zones.map((zone) => ({
          name: zoneName(zone, cityNames),
          ...localTimes(lang, zone, start, meetingEnd(start, duration)),
        }))
  const copy = local
    .map(({ name, date, range }) => `${name}, ${date}, ${range}`)
    .join("\n")

  return (
    <ToolPanelCard>
      <CardHeader>
        <CardTitle>
          <h2>{m.suggestions}</h2>
        </CardTitle>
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
                    <bdi>{clock.format(time)}</bdi>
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
                {local.map(({ name, date, range }, index) => (
                  <div key={index} className="px-3 py-2">
                    <dt className="text-sm font-medium">
                      <bdi>{name}</bdi>
                    </dt>
                    <dd className="mt-0.5 text-sm text-muted-foreground">
                      <bdi>{date}</bdi>
                    </dd>
                    <dd className="mt-0.5 text-sm font-medium wrap-anywhere">
                      <bdi>{range}</bdi>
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
