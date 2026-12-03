import type { CSSProperties } from "react"
import { Label } from "@workspace/ui/components/ui/label"
import { cn } from "@workspace/ui/lib/utils"
import type { Plan, Slot } from "./core/plan"
import { changesClockOffset, dateAt, slotLabel, timeFromStart } from "./export"
import type { Messages } from "./messages"

export function roundLabel(plan: Plan, round: number, m: Messages) {
  return plan.format === "elimination" && round === plan.rounds.length
    ? m.final
    : m.round.replace("{round}", String(round))
}

function BracketSlot({
  slot,
  messages: m,
}: {
  slot: Slot
  messages: Messages
}) {
  const label = slotLabel(slot, m)
  return (
    <div className="flex min-w-0 items-center gap-2 px-2.5 py-1.5 text-sm">
      {"seed" in slot && (
        <span
          className="min-w-6 shrink-0 text-xs font-medium text-muted-foreground tabular-nums"
          dir="ltr"
        >
          #{slot.seed}
        </span>
      )}
      <bdi title={label} className="font-medium wrap-anywhere md:truncate">
        {label}
      </bdi>
    </div>
  )
}

export function Bracket({
  plan,
  messages: m,
}: {
  plan: Plan
  messages: Messages
}) {
  return (
    <div
      className="min-w-0 overflow-x-auto rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      role="region"
      aria-label={m.bracket}
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling across bracket columns.
      tabIndex={0}
    >
      <div className="grid gap-5 md:flex md:w-max md:min-w-full md:gap-6 md:pb-1">
        {plan.rounds.map((round, column) => (
          <section
            key={round.number}
            className="min-w-0 md:w-56 md:shrink-0 md:grow"
          >
            <h3 className="mb-2 text-sm font-semibold md:truncate">
              {roundLabel(plan, round.number, m)}
            </h3>
            <ol
              role="list"
              className="grid gap-2 md:gap-0"
              style={
                { "--slot-height": `${104 * 2 ** column}px` } as CSSProperties
              }
            >
              {round.pairings.map((pairing, index) => (
                <li
                  key={index}
                  className="relative flex min-w-0 items-center md:h-[var(--slot-height)]"
                >
                  <div className="w-full min-w-0 divide-y overflow-hidden rounded-lg border bg-background shadow-xs">
                    {pairing.number !== null && (
                      <p className="bg-muted/50 px-2.5 py-1 text-xs font-medium text-muted-foreground">
                        {m.match.replace("{match}", String(pairing.number))}
                      </p>
                    )}
                    <BracketSlot slot={pairing.first} messages={m} />
                    {pairing.second ? (
                      <BracketSlot slot={pairing.second} messages={m} />
                    ) : (
                      <p className="px-2.5 py-1.5 text-sm text-muted-foreground">
                        {m.bye}
                      </p>
                    )}
                  </div>
                  {column > 0 && (
                    <span
                      aria-hidden="true"
                      className="absolute end-full top-1/2 hidden h-px w-3.5 bg-muted-foreground/75 md:block"
                    />
                  )}
                  {column + 1 < plan.rounds.length && (
                    <>
                      <span
                        aria-hidden="true"
                        className="absolute start-full top-1/2 hidden h-px w-3 bg-muted-foreground/75 md:block"
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute start-[calc(100%+0.75rem)] hidden w-px bg-muted-foreground/75 md:block",
                          index % 2 === 0
                            ? "top-1/2 -bottom-px"
                            : "top-0 bottom-1/2"
                        )}
                      />
                    </>
                  )}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  )
}

export function Schedule({
  plan,
  roundIndex,
  setRoundIndex,
  messages: m,
  lang,
  id,
}: {
  plan: Plan
  roundIndex: number
  setRoundIndex: (index: number) => void
  messages: Messages
  lang: string
  id: string
}) {
  const round = plan.rounds[roundIndex]!
  const [beforeResting, afterResting] = m.rests.split("{entrant}")
  const formatter = new Intl.DateTimeFormat(lang, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: changesClockOffset(plan) ? "shortOffset" : undefined,
  })
  const time = (minutes: number) =>
    plan.start === null
      ? timeFromStart(minutes)
      : formatter.format(dateAt(plan.start, minutes))

  return (
    <section className="grid min-w-0 gap-3" aria-label={m.schedule}>
      <div className="flex flex-wrap items-center gap-2 print:hidden">
        <Label htmlFor={id}>{m.roundPicker}</Label>
        <select
          id={id}
          className="h-9 max-w-full min-w-0 rounded-md border bg-background px-2.5 text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          value={roundIndex}
          onChange={(event) => setRoundIndex(Number(event.currentTarget.value))}
        >
          {plan.rounds.map((item, index) => (
            <option key={item.number} value={index}>
              {roundLabel(plan, item.number, m)}
            </option>
          ))}
        </select>
      </div>

      <ol
        role="list"
        className="grid gap-2 sm:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))]"
      >
        {round.matches.map((match) => (
          <li
            key={match.number}
            className="grid min-w-0 gap-2 rounded-lg border bg-background p-3 shadow-xs"
          >
            <div className="flex flex-wrap justify-between gap-x-2 text-xs font-medium text-muted-foreground">
              <span>{m.match.replace("{match}", String(match.number))}</span>
              <span>{m.venue.replace("{area}", String(match.area))}</span>
            </div>
            <div className="grid gap-0.5 text-sm font-semibold wrap-anywhere">
              <bdi>{slotLabel(match.first, m)}</bdi>
              <bdi>{slotLabel(match.second, m)}</bdi>
            </div>
            <dl className="flex flex-wrap gap-x-5 gap-y-1 border-t pt-2 text-sm">
              <div>
                <dt className="text-xs text-muted-foreground">{m.start}</dt>
                <dd>
                  <bdi dir={plan.start === null ? "ltr" : "auto"}>
                    {time(match.startMinute)}
                  </bdi>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">{m.end}</dt>
                <dd>
                  <bdi dir={plan.start === null ? "ltr" : "auto"}>
                    {time(match.endMinute)}
                  </bdi>
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
      {round.resting && (
        <p className="min-w-0 text-sm wrap-anywhere text-muted-foreground">
          {beforeResting}
          <bdi>{round.resting.name}</bdi>
          {afterResting}
        </p>
      )}
    </section>
  )
}
