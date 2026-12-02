import { useId, useState } from "react"
import type { KeyboardEvent } from "react"
import { cn } from "@workspace/ui/lib/utils"
import { RANKS, SUITS, cardOwner, highCardPoints, suitRanks } from "./core/deal"
import type { Card, Deal, Rank, Seat, Suit } from "./core/deal"
import type { Messages } from "./messages"

const SYMBOLS: Record<Suit, string> = { S: "♠", H: "♥", D: "♦", C: "♣" }
const TABLE_ORDER = ["N", "W", "E", "S"] as const

function rankText(rank: Rank) {
  return rank === "T" ? "10" : rank
}

function isRed(suit: Suit) {
  return suit === "H" || suit === "D"
}

export function HandTable({
  messages,
  deal,
  active,
  onSelect,
}: {
  messages: Messages
  deal: Deal
  active: Seat
  onSelect: (seat: Seat) => void
}) {
  const id = useId()
  return (
    <div
      role="group"
      aria-label={messages.board}
      dir="ltr"
      className="grid min-w-0 grid-cols-2 items-start gap-2 rounded-xl border border-emerald-950/40 bg-[#163e34] p-2.5 text-[#f1f8ee] shadow-sm sm:gap-3 sm:p-4"
    >
      {TABLE_ORDER.map((seat) => {
        const hand = deal.hands[seat] ?? []
        const rows = SUITS.map((suit) => ({
          suit,
          ranks: suitRanks(hand, suit).map(rankText).join(" "),
        }))
        const count = messages.count.replace("{count}", String(hand.length))
        const points = messages.points.replace(
          "{points}",
          String(highCardPoints(hand))
        )
        return (
          <button
            key={seat}
            type="button"
            aria-pressed={active === seat}
            aria-label={messages.seats[seat]}
            aria-describedby={`${id}-${seat}`}
            onClick={() => onSelect(seat)}
            className={cn(
              "grid min-h-23 min-w-0 cursor-pointer gap-2 rounded-lg border border-white/15 bg-white/7 p-2.5 text-left transition-colors hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7e7a4] sm:p-3",
              (seat === "N" || seat === "S") &&
                "col-span-2 w-full max-w-64 justify-self-center",
              active === seat &&
                "border-[#c7e7a4] bg-white/12 ring-1 ring-[#c7e7a4]"
            )}
          >
            <span
              className="flex min-w-0 flex-wrap items-start justify-between gap-x-2 gap-y-0.5"
              dir="auto"
            >
              <span className="inline-flex flex-wrap items-baseline gap-x-1.5 text-sm font-semibold">
                <span>{messages.seats[seat]}</span>
                <span
                  aria-hidden="true"
                  dir="ltr"
                  className="font-mono text-[10px] font-medium text-[#dbece2]"
                >
                  {seat}
                </span>
              </span>
              <span className="text-xs text-[#dbece2]">{points}</span>
            </span>
            <span dir="auto" className="text-xs text-[#dbece2]">
              {count}
            </span>
            <span id={`${id}-${seat}`} className="sr-only">
              {[
                count,
                points,
                ...rows
                  .filter(({ ranks }) => ranks)
                  .map(({ suit, ranks }) => `${messages.suits[suit]} ${ranks}`),
              ].join(" · ")}
            </span>
            {hand.length === 0 ? (
              <span dir="auto" className="text-xs text-[#c5dfd0]">
                {messages.nothingAssigned}
              </span>
            ) : (
              <span className="grid gap-0.5 font-mono text-sm">
                {rows.map(({ suit, ranks }) => {
                  return (
                    <span
                      key={suit}
                      className="grid grid-cols-[1.1rem_minmax(0,1fr)] gap-1 leading-snug"
                    >
                      <span
                        aria-label={messages.suits[suit]}
                        className={isRed(suit) ? "text-[#ffb6b4]" : undefined}
                      >
                        {SYMBOLS[suit]}
                      </span>
                      <span className="min-w-0 wrap-break-word">
                        {ranks || "–"}
                      </span>
                    </span>
                  )
                })}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

export function CardPicker({
  messages,
  deal,
  active,
  onCard,
}: {
  messages: Messages
  deal: Deal
  active: Seat
  onCard: (card: Card) => void
}) {
  const [focused, setFocused] = useState<Record<Suit, Rank>>({
    S: "A",
    H: "A",
    D: "A",
    C: "A",
  })

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = RANKS.length - 1
    const next = {
      ArrowLeft: Math.max(0, index - 1),
      ArrowRight: Math.min(last, index + 1),
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    event.currentTarget.parentElement
      ?.querySelector<HTMLButtonElement>(`[data-rank="${RANKS[next]}"]`)
      ?.focus()
  }

  return (
    <div className="grid min-w-0 gap-3">
      <h2 className="text-sm font-semibold">
        {messages.pickingFor.replace("{seat}", messages.seats[active])}
      </h2>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {messages.pickHint}
      </p>
      {SUITS.map((suit) => {
        const red = isRed(suit)
        return (
          <div
            key={suit}
            role="group"
            aria-label={messages.suits[suit]}
            dir="ltr"
            className="grid grid-cols-[1.35rem_minmax(0,1fr)] items-start gap-1.5"
          >
            <span
              aria-hidden="true"
              className={cn(
                "pt-1 text-lg font-semibold",
                red && "text-red-700 dark:text-red-300"
              )}
            >
              {SYMBOLS[suit]}
            </span>
            <div className="grid grid-cols-7 gap-1 sm:grid-cols-13 lg:grid-cols-7 xl:grid-cols-13">
              {RANKS.map((rank, index) => {
                const card = `${suit}${rank}` as Card
                const owner = cardOwner(deal, card)
                const selected = owner === active
                const description = messages.card
                  .replace("{rank}", rankText(rank))
                  .replace("{suit}", messages.suits[suit])
                return (
                  <button
                    key={card}
                    type="button"
                    data-rank={rank}
                    aria-label={
                      owner
                        ? `${description} · ${messages.seats[owner]}`
                        : description
                    }
                    aria-pressed={selected}
                    onClick={() => onCard(card)}
                    tabIndex={focused[suit] === rank ? 0 : -1}
                    onFocus={() =>
                      setFocused((previous) => ({ ...previous, [suit]: rank }))
                    }
                    onKeyDown={(event) => navigate(event, index)}
                    className={cn(
                      "grid h-10 min-w-0 cursor-pointer grid-rows-[1fr_auto] items-center justify-center rounded-md border border-border py-0.5 font-mono text-xs font-semibold transition-colors hover:border-foreground/45 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring",
                      owner && "bg-muted/60",
                      red && "text-red-700 dark:text-red-300",
                      selected &&
                        "border-primary bg-primary text-primary-foreground dark:text-primary-foreground"
                    )}
                  >
                    <span aria-hidden="true">{rankText(rank)}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-3 text-[10px] leading-3 font-medium",
                        !selected && "text-muted-foreground"
                      )}
                    >
                      {owner}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
