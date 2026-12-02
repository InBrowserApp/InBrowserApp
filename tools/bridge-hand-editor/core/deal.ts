export const SEATS = ["N", "E", "S", "W"] as const
export const SUITS = ["S", "H", "D", "C"] as const
export const RANKS = [
  "A",
  "K",
  "Q",
  "J",
  "T",
  "9",
  "8",
  "7",
  "6",
  "5",
  "4",
  "3",
  "2",
] as const
export const VULNERABILITIES = ["None", "NS", "EW", "All", "?"] as const

export type Seat = (typeof SEATS)[number]
export type Suit = (typeof SUITS)[number]
export type Rank = (typeof RANKS)[number]
export type Vulnerability = (typeof VULNERABILITIES)[number]
export type Card = `${Suit}${Rank}`
export type Deal = {
  hands: Record<Seat, Card[] | null>
  dealer: Seat | "?"
  vulnerability: Vulnerability
}

export const EMPTY: Deal = {
  hands: { N: null, E: null, S: null, W: null },
  dealer: "N",
  vulnerability: "None",
}

export const EXAMPLE_PBN = `[Dealer "N"]\n[Vulnerable "None"]\n[Deal "N:AKJ4.AJ8.KT7.643 T98.KT62.A84.QT2 Q65.Q94.J65.AKJ9 732.753.Q932.875"]`

export function cardOwner(deal: Deal, card: Card) {
  return SEATS.find((seat) => deal.hands[seat]?.includes(card))
}

export function assignCard(deal: Deal, seat: Seat, card: Card): Deal | null {
  const current = deal.hands[seat] ?? []
  const previous = cardOwner(deal, card)
  if (previous !== seat && current.length >= 13) return null

  const hands = { ...deal.hands }
  if (previous) {
    const remaining = hands[previous]!.filter((item) => item !== card)
    hands[previous] = remaining.length ? remaining : null
  }
  if (previous !== seat) hands[seat] = [...current, card]
  return { ...deal, hands }
}

export function suitRanks(hand: Card[], suit: Suit) {
  return RANKS.filter((rank) => hand.includes(`${suit}${rank}`))
}

const POINTS: Partial<Record<Rank, number>> = { A: 4, K: 3, Q: 2, J: 1 }

export function highCardPoints(hand: Card[]) {
  return hand.reduce(
    (total, card) => total + (POINTS[card.charAt(1) as Rank] ?? 0),
    0
  )
}

function clockwise(first: Seat) {
  const start = SEATS.indexOf(first)
  return [...SEATS.slice(start), ...SEATS.slice(0, start)]
}

function readHands(value: string): Deal["hands"] | null {
  const [direction, cardText, extra] = value.trim().toUpperCase().split(":")
  const first = SEATS.find((seat) => seat === direction)
  if (!first || !cardText || extra !== undefined) return null
  const groups = cardText.trim().split(/\s+/)
  if (groups.length !== 4) return null
  const hands = { ...EMPTY.hands }
  const seen = new Set<Card>()

  for (const [index, seat] of clockwise(first).entries()) {
    const group = groups[index]!
    if (group === "-") continue
    const suits = group.split(".")
    if (suits.length !== 4) return null
    const hand: Card[] = []
    for (const [suitIndex, ranks] of suits.entries()) {
      for (const rank of ranks) {
        if (!RANKS.includes(rank as Rank)) return null
        const card = `${SUITS[suitIndex]!}${rank as Rank}` as Card
        if (seen.has(card)) return null
        seen.add(card)
        hand.push(card)
      }
    }
    if (hand.length > 13) return null
    hands[seat] = hand
  }
  return hands
}

const PBN_TOKENS =
  /\{[^}]*\}|^[ \t]*%[^\n]*|;[^\n]*|\[\s*([A-Za-z][A-Za-z0-9_]*)\s*"((?:\\.|[^"\\])*)"\s*\]|\n[ \t]*\n/gm
const VULNERABILITY: Record<string, Vulnerability> = {
  NONE: "None",
  LOVE: "None",
  "-": "None",
  NS: "NS",
  EW: "EW",
  ALL: "All",
  BOTH: "All",
}

export function readPbn(input: string): Deal | null {
  const tags = new Map<string, string>()
  let ended = false
  const source = input.trim().replace(/\r\n?/g, "\n")
  for (const [token, name, value] of source.matchAll(PBN_TOKENS)) {
    if (!name) {
      // A blank line separates games unless consumed inside a brace comment.
      if (token.startsWith("\n") && tags.size > 0) ended = true
      continue
    }
    if (ended) return null
    const key = name.toLowerCase()
    if (tags.has(key)) {
      if (key === "deal") return null
      continue
    }
    tags.set(key, value!.trim())
  }
  const hands = readHands(tags.get("deal") ?? input)
  if (!hands) return null
  const dealer = tags.get("dealer")?.toUpperCase()
  return {
    hands,
    dealer: SEATS.find((seat) => seat === dealer) ?? "?",
    vulnerability:
      VULNERABILITY[tags.get("vulnerable")?.toUpperCase() ?? ""] ?? "?",
  }
}

const MANDATORY_TAGS = [
  "Event",
  "Site",
  "Date",
  "Board",
  "West",
  "North",
  "East",
  "South",
  "Dealer",
  "Vulnerable",
  "Deal",
  "Scoring",
  "Declarer",
  "Contract",
  "Result",
]

export function writePbn(deal: Deal) {
  const first = deal.dealer === "?" ? "N" : deal.dealer
  const hands = clockwise(first).map((seat) => {
    const hand = deal.hands[seat]
    return hand
      ? SUITS.map((suit) => suitRanks(hand, suit).join("")).join(".")
      : "-"
  })
  const tags: Record<string, string> = {
    Dealer: deal.dealer,
    Vulnerable: deal.vulnerability,
    Deal: `${first}:${hands.join(" ")}`,
  }
  const line = (name: string) => `[${name} "${tags[name] ?? ""}"]`
  return {
    preview: Object.keys(tags).map(line).join("\n"),
    file: `${MANDATORY_TAGS.map(line).join("\r\n")}\r\n\r\n`,
  }
}
