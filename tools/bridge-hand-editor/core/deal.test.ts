import { expect, test } from "vitest"
import {
  EMPTY,
  EXAMPLE_PBN,
  SEATS,
  assignCard,
  cardOwner,
  highCardPoints,
  readPbn,
  suitRanks,
  writePbn,
} from "./deal"

test("exports the complete example in canonical PBN order with forty points", () => {
  const deal = readPbn(EXAMPLE_PBN)!
  expect(SEATS.map((seat) => deal.hands[seat]!.length)).toEqual([
    13, 13, 13, 13,
  ])
  expect(SEATS.map((seat) => highCardPoints(deal.hands[seat]!))).toEqual([
    16, 9, 13, 2,
  ])
  expect(suitRanks(deal.hands.N!, "S")).toEqual(["A", "K", "J", "4"])
  const pbn = writePbn(deal)
  expect(pbn.preview).toBe(EXAMPLE_PBN)
  expect(pbn.file).toMatch(/^(?:\[[^\r\n]+\]\r\n){15}\r\n$/)
  expect(readPbn(pbn.file)).toEqual(deal)
})

test("reads arbitrary starting seats, preserves zero-card hands, and exports from the dealer", () => {
  const deal = readPbn(
    `% [Deal "N:- - - -"]\n[Dealer "e"] [Dealer "W"]\n[Vulnerable "Both"]\n{\n\n[Deal "W:- - - -"]\n}\n; [Deal "E:- - - -"]\n[Deal "s:..a. - ... k..."]`
  )!
  expect(deal.hands).toEqual({ N: [], E: ["SK"], S: ["DA"], W: null })
  expect(deal.dealer).toBe("E")
  expect(deal.vulnerability).toBe("All")
  expect(writePbn(deal).preview).toContain('[Deal "E:K... ..A. - ..."]')
  const bare = readPbn("W:2a... - ... -")!
  expect(bare.dealer).toBe("?")
  expect(bare.vulnerability).toBe("?")
  expect(writePbn(bare).preview).toContain('[Deal "N:- ... - A2..."]')
  expect(readPbn('[Vulnerable "Love"] [Deal "N:- - - -"]')?.vulnerability).toBe(
    "None"
  )
})

test.each([
  "",
  "X:- - - -",
  "N:",
  "N:- - - -:extra",
  "N:- - -",
  "N:A.. - - -",
  "N:Z... - - -",
  "N:AA... - - -",
  "N:A... A... - -",
  "N:AKQJT98765432.A.. - - -",
  '[Deal "N:- - - -"] [Deal "N:- - - -"]',
  '[Dealer "W"]\n[Vulnerable "All"]\n\n[Dealer "E"]\n[Deal "E:A... - - -"]',
  '[Deal "E:A... - - -"]\r\n \t\r\n[Board "2"]',
])("rejects malformed deals and duplicate cards (%s)", (source) => {
  expect(readPbn(source)).toBeNull()
})

test("toggles or moves a card atomically and leaves full hands intact", () => {
  const started = assignCard(EMPTY, "N", "SA")!
  expect(cardOwner(started, "SA")).toBe("N")
  expect(cardOwner(started, "HK")).toBeUndefined()
  const transferred = assignCard(started, "E", "SA")!
  expect(transferred.hands).toEqual({ N: null, E: ["SA"], S: null, W: null })
  expect(started.hands.N).toEqual(["SA"])
  const removed = assignCard(transferred, "E", "SA")!
  expect(removed.hands.E).toBeNull()
  const sample = readPbn(EXAMPLE_PBN)!
  expect(assignCard(sample, "N", "SK")?.hands.N?.length).toBe(12)
  expect(assignCard(sample, "N", "SQ")).toBeNull()
  expect(cardOwner(sample, "SQ")).toBe("S")
})
