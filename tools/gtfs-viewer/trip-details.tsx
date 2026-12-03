import { useCallback, useId, useMemo, useState } from "react"
import { OfflineMap } from "@workspace/ui/components/tool/offline-map"
import { Switch } from "@workspace/ui/components/ui/switch"
import { Clock3, MapPin } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import { tripTimes, type Feed, type Trip } from "./core/feed"
import { mapTrip } from "./core/selection"
import type { Messages } from "./messages"

export function TripDetails({
  feed,
  trip,
  messages,
  streetMap,
  onStreetMapChange,
  number,
}: {
  feed: Feed
  trip: Trip
  messages: Messages
  streetMap: boolean
  onStreetMapChange: (enabled: boolean) => void
  number: Intl.NumberFormat
}) {
  const id = useId()
  const [selected, setSelected] = useState<number>()
  const { times, labels, features, hasShape, hasLine } = useMemo(() => {
    const times = tripTimes(feed, trip)
    const labels = new Map(
      times.map(
        ({ id }, index) => [index, feed.stops.get(id)?.name ?? id] as const
      )
    )
    return { times, labels, ...mapTrip(feed, trip) }
  }, [feed, trip])
  const hasStops = features.some(({ geometry }) => geometry?.type === "Point")
  const hasMap = hasLine || hasStops
  const selectStop = useCallback(
    (index: number) => {
      if (features[index]?.geometry?.type === "Point") {
        setSelected((current) => (current === index ? undefined : index))
      }
    },
    [features]
  )

  return (
    <>
      <section
        aria-labelledby={id + "-map"}
        className="grid min-w-0 gap-3 rounded-xl border bg-card p-3 sm:p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3
            id={id + "-map"}
            className="flex items-center gap-2 text-sm font-semibold"
          >
            <MapPin
              className="size-4 text-muted-foreground"
              aria-hidden="true"
            />
            {messages.routeMap}
          </h3>
          {hasMap && (
            <label className="flex min-h-8 cursor-pointer items-center gap-2 text-xs text-muted-foreground">
              <Switch
                checked={streetMap}
                onCheckedChange={onStreetMapChange}
                size="sm"
              />
              {messages.streetMap}
            </label>
          )}
        </div>
        {hasMap ? (
          <OfflineMap
            messages={{
              map: messages.routeMap,
              fit: messages.fitMap,
              zoomIn: messages.zoomIn,
              zoomOut: messages.zoomOut,
            }}
            features={features}
            labels={labels}
            selected={selected}
            onSelect={selectStop}
            streetMap={streetMap}
            dashedLines={!hasShape}
          />
        ) : (
          <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
            {messages.mapUnavailable}
          </p>
        )}
        {hasMap && (
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            {hasLine && (
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={cn(
                    "w-5 border-t-2 border-[#067b83] dark:border-[#69d5d3]",
                    !hasShape && "border-dashed"
                  )}
                />
                {hasShape ? messages.shape : messages.stopLine}
              </span>
            )}
            {hasStops && (
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="size-2.5 rounded-full border-2 border-[#067b83] dark:border-[#69d5d3]"
                />
                {messages.stops}
              </span>
            )}
          </div>
        )}
      </section>
      <section
        aria-labelledby={id + "-times"}
        className="min-w-0 overflow-hidden rounded-xl border bg-card"
      >
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b px-4 py-3">
          <h3
            id={id + "-times"}
            className="flex items-center gap-2 text-sm font-semibold"
          >
            <Clock3
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            {messages.stopTimes}
            <span className="text-xs font-normal text-muted-foreground tabular-nums">
              {number.format(times.length)}
            </span>
          </h3>
          <dl className="flex min-w-0 flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <div className="flex min-w-0 gap-1.5">
              <dt className="shrink-0">{messages.tripId}</dt>
              <dd className="font-mono wrap-anywhere text-foreground">
                <bdi>{trip.id}</bdi>
              </dd>
            </div>
            <div className="flex min-w-0 gap-1.5">
              <dt className="shrink-0">{messages.serviceId}</dt>
              <dd className="font-mono wrap-anywhere text-foreground">
                <bdi>{trip.serviceId || "—"}</bdi>
              </dd>
            </div>
          </dl>
        </div>
        {feed.frequencies.has(trip.id) && (
          <p className="border-b bg-muted/40 px-4 py-2.5 text-xs text-muted-foreground">
            {messages.frequencyNote}
          </p>
        )}
        {times.length ? (
          <div className="max-h-100 overflow-auto">
            <table
              aria-labelledby={id + "-times"}
              className="w-full text-start text-sm"
            >
              <thead className="sticky top-0 z-10 bg-muted">
                <tr>
                  <th
                    scope="col"
                    className="px-3 py-2 text-start font-medium sm:px-4"
                  >
                    {messages.stop}
                  </th>
                  <th scope="col" className="px-2 py-2 text-end font-medium">
                    {messages.arrival}
                  </th>
                  <th
                    scope="col"
                    className="py-2 ps-2 pe-3 text-end font-medium sm:pe-4"
                  >
                    {messages.departure}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {times.map((time, index) => {
                  const label = labels.get(index) || "—"
                  const name = (
                    <>
                      <bdi className="block">{label}</bdi>
                      {time.id && time.id !== label && (
                        <bdi className="block font-mono text-xs font-normal text-muted-foreground">
                          {time.id}
                        </bdi>
                      )}
                    </>
                  )
                  return (
                    <tr
                      key={index}
                      className={cn(selected === index && "bg-muted")}
                    >
                      <td className="px-3 py-1.5 sm:px-4">
                        <div className="flex items-center gap-2">
                          <bdi className="min-w-5 text-xs text-muted-foreground tabular-nums">
                            {time.sequence}
                          </bdi>
                          {features[index]?.geometry?.type === "Point" ? (
                            <button
                              type="button"
                              className="min-h-8 rounded-sm text-start font-medium wrap-anywhere hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                              aria-pressed={selected === index}
                              onClick={() => selectStop(index)}
                            >
                              {name}
                            </button>
                          ) : (
                            <span className="py-1 wrap-anywhere">{name}</span>
                          )}
                        </div>
                      </td>
                      <td className="px-2 py-2 text-end font-mono text-xs tabular-nums sm:text-sm">
                        <bdi>{time.arrival || "—"}</bdi>
                      </td>
                      <td className="py-2 ps-2 pe-3 text-end font-mono text-xs tabular-nums sm:pe-4 sm:text-sm">
                        <bdi>{time.departure || "—"}</bdi>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p role="status" className="p-4 text-sm text-muted-foreground">
            {messages.noStopTimes}
          </p>
        )}
      </section>
    </>
  )
}
