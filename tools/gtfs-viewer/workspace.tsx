import { useId, useMemo, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Route as RouteIcon, Search } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import { firstDeparture, type Feed, type Route, type Trip } from "./core/feed"
import { listTrips } from "./core/selection"
import { TripDetails } from "./trip-details"
import type { Messages } from "./messages"

const batchSize = 80

function routeTitle(route: Route) {
  return route.longName || route.shortName || route.id
}

function tripLabel(feed: Feed, trip: Trip) {
  return [firstDeparture(feed, trip), trip.headsign, trip.id]
    .filter(Boolean)
    .join(" · ")
}

export function Workspace({
  source,
  messages,
  lang,
}: {
  source: { feed: Feed; sample: boolean }
  messages: Messages
  lang: string
}) {
  const { feed } = source
  const id = useId()
  const [routeId, setRouteId] = useState(feed.routes[0]!.id)
  const [tripId, setTripId] = useState("")
  const [date, setDate] = useState("")
  const [query, setQuery] = useState("")
  const [limit, setLimit] = useState(batchSize)
  const [streetMap, setStreetMap] = useState(source.sample)

  const number = useMemo(() => new Intl.NumberFormat(lang), [lang])
  const route =
    feed.routes.find((route) => route.id === routeId) ?? feed.routes[0]!
  const routes = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase(lang)
    return feed.routes.filter(({ id, shortName, longName }) =>
      [shortName, longName, id].some((name) =>
        name.toLocaleLowerCase(lang).includes(needle)
      )
    )
  }, [feed, lang, query])
  const trips = useMemo(
    () => listTrips(feed, route.id, date),
    [feed, route.id, date]
  )
  const trip = trips.find((item) => item.id === tripId) ?? trips[0]

  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(17.5rem,1fr)_minmax(0,3fr)]">
      <aside
        aria-labelledby={id + "-routes"}
        className="min-w-0 overflow-hidden rounded-xl border bg-card"
      >
        <div className="grid gap-3 border-b p-3 sm:p-4">
          <h2
            id={id + "-routes"}
            className="flex items-center gap-2 text-sm font-semibold"
          >
            <RouteIcon
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            {messages.routes}
            <span className="ms-auto text-xs font-normal text-muted-foreground tabular-nums">
              {number.format(feed.routes.length)}
            </span>
          </h2>
          <div className="relative">
            <Search
              className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              className="ps-9"
              aria-label={messages.searchRoutes}
              placeholder={messages.searchRoutes}
              value={query}
              onChange={(event) => {
                setQuery(event.currentTarget.value)
                setLimit(batchSize)
              }}
            />
          </div>
        </div>
        <div
          role="group"
          aria-labelledby={id + "-routes"}
          className="max-h-48 space-y-1 overflow-auto p-2 lg:max-h-125"
        >
          {routes.slice(0, limit).map((item) => (
            <label
              key={item.id}
              aria-label={routeTitle(item)}
              className={cn(
                "flex min-h-11 w-full min-w-0 cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-start text-sm hover:bg-muted has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-2 has-[:focus-visible]:outline-ring",
                item.id === route.id && "bg-muted font-medium"
              )}
            >
              <input
                type="radio"
                name={id + "-selected-route"}
                className="sr-only"
                checked={item.id === route.id}
                onChange={() => {
                  setRouteId(item.id)
                  setTripId("")
                }}
              />
              <span
                className="h-6 w-1 shrink-0 rounded-full bg-muted-foreground/40"
                style={item.color ? { backgroundColor: item.color } : undefined}
              />
              <span className="min-w-0">
                <bdi className="block wrap-anywhere">
                  {item.shortName && item.shortName !== routeTitle(item) && (
                    <span className="me-1.5 font-semibold">
                      {item.shortName}
                    </span>
                  )}
                  {routeTitle(item)}
                </bdi>
                <bdi className="block text-xs font-normal wrap-anywhere text-muted-foreground">
                  {item.id}
                </bdi>
              </span>
            </label>
          ))}
          {!routes.length && (
            <p role="status" className="p-2.5 text-sm text-muted-foreground">
              {messages.noRoutes}
            </p>
          )}
          {limit < routes.length && (
            <Button
              className="w-full"
              variant="ghost"
              onClick={() => setLimit(limit + batchSize)}
            >
              {messages.showMore}
            </Button>
          )}
        </div>
      </aside>
      <section className="grid min-w-0 gap-4" aria-labelledby={id + "-route"}>
        <div className="grid gap-4 rounded-xl border bg-card p-4">
          <h2
            id={id + "-route"}
            className="text-lg font-semibold wrap-anywhere"
          >
            <bdi>{routeTitle(route)}</bdi>
          </h2>
          <div className="grid min-w-0 items-start gap-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <label className="grid min-w-0 gap-1.5 text-sm font-medium">
              {messages.serviceDate}
              <Input
                type="date"
                disabled={!feed.calendar.size && !feed.exceptions.size}
                className="w-full min-w-0"
                value={date}
                onChange={(event) => setDate(event.currentTarget.value)}
              />
            </label>
            <label className="grid min-w-0 gap-1.5 text-sm font-medium">
              <span>
                {messages.trips}{" "}
                <span className="ms-1 text-xs font-normal text-muted-foreground tabular-nums">
                  {number.format(trips.length)}
                </span>
              </span>
              <select
                dir="auto"
                value={trip?.id ?? ""}
                disabled={!trip}
                onChange={(event) => setTripId(event.currentTarget.value)}
                className="h-9 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm font-normal focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-60"
              >
                {!trip && <option value="">—</option>}
                {trips.map((item) => (
                  <option key={item.id} value={item.id}>
                    {tripLabel(feed, item)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {date ? (
            <Button
              className="w-fit"
              variant="outline"
              size="sm"
              onClick={() => setDate("")}
            >
              {messages.allDates}
            </Button>
          ) : (
            <p className="text-xs text-muted-foreground">{messages.allDates}</p>
          )}
        </div>
        {trip ? (
          <TripDetails
            key={JSON.stringify([route.id, trip.id])}
            feed={feed}
            trip={trip}
            messages={messages}
            streetMap={streetMap}
            onStreetMapChange={setStreetMap}
            number={number}
          />
        ) : (
          <p
            role="status"
            className="rounded-xl border bg-muted/30 p-4 text-sm text-muted-foreground"
          >
            {feed.trips.get(route.id)?.length
              ? messages.noTrips
              : messages.noRouteTrips}
          </p>
        )}
      </section>
    </div>
  )
}
