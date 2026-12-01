import { expect, test } from "vitest"

import { analyzeTrace, messageHeaders } from "./trace"

const line = (date: string) =>
  `Received: from sender.example by relay.example; ${date}`

test("unfolds messages, reverses recorded hops, and compares absolute times", () => {
  const source = [
    "rEcEiVeD: from relay.example (inside (nested\\) by fake); escaped) by final.example with ESMTPS;",
    "\tTue, 1 Dec 2026 10:00:42 +0000",
    'Received: from sender.example id "text \\" by fake" by relay.example with SMTP;',
    " Tue, 1 Dec 2026 11:00:00 +0100",
    "From: sender@example.net",
    "",
    "Received: from body by fake; Tue, 1 Dec 2026 10:00:50 +0000",
  ].join("\r\n")

  const trace = analyzeTrace("\uFEFF" + source)
  expect(trace?.elapsed).toBe(42)
  expect(trace?.hops).toMatchObject([
    {
      from: "sender.example",
      by: "relay.example",
      via: "SMTP",
      at: Date.UTC(2026, 11, 1, 10),
      delay: null,
    },
    {
      from: "relay.example",
      by: "final.example",
      via: "ESMTPS",
      at: Date.UTC(2026, 11, 1, 10, 0, 42),
      delay: 42,
    },
  ])
  expect(trace?.hops[1]?.raw).toContain("\r\n\tTue")
  expect(trace?.hops[1]?.raw).toMatch(/^rEcEiVeD:/)
  expect(messageHeaders("\uFEFF" + source)).toBe(source.split("\r\n\r\n")[0])
})

test("distinguishes missing trace and incomplete hop values", () => {
  expect(analyzeTrace("ordinary text")).toBeUndefined()
  expect(analyzeTrace("From: sender@example.com")?.hops).toEqual([])
  expect(
    analyzeTrace("Received: from (unknown) by local.example with")?.hops
  ).toEqual([
    {
      from: "",
      by: "local.example",
      via: "",
      at: null,
      delay: null,
      raw: "Received: from (unknown) by local.example with",
    },
  ])
  expect(analyzeTrace("Received:")?.hops[0]?.by).toBe("")
})

test.each([
  ["1 Dec 2026 12:30 -0530", Date.UTC(2026, 11, 1, 18)],
  ["1 Dec 26 12:30 EST", Date.UTC(2026, 11, 1, 17, 30)],
  ["1 Dec 60 12:30 UT", Date.UTC(1960, 11, 1, 12, 30)],
  ["1 Dec 126 12:30 GMT", Date.UTC(2026, 11, 1, 12, 30)],
  ["1 Dec 2026 23:59:60 +0000", Date.UTC(2026, 11, 2)],
  ["31 Nov 2026 12:30 GMT", null],
  ["1 Xxx 2026 12:30 GMT", null],
  ["1 Dec 1899 12:30 GMT", null],
  ["1 Dec 2026 24:30 GMT", null],
  ["1 Dec 2026 12:60 GMT", null],
  ["1 Dec 2026 12:59:61 GMT", null],
  ["1 Dec 2026 12:30 +2400", null],
  ["1 Dec 2026 12:30 +0060", null],
  ["1 Dec 2026 12:30", null],
])(
  "parses dates only when their reported time can be interpreted: %s",
  (value, expected) => {
    expect(analyzeTrace(line(value))?.hops[0]?.at).toBe(expected)
  }
)

test("keeps decreasing timestamps and gaps visible without inferring a delay", () => {
  const early = line("1 Dec 2026 12:00 +0000")
  const late = line("1 Dec 2026 12:01 +0000")
  const unknown = line("unknown")
  const decreasing = analyzeTrace([early, late].join("\n"))
  expect(decreasing?.hops[1]?.delay).toBe(-60)
  expect(decreasing?.elapsed).toBeNull()
  expect(analyzeTrace([late, unknown].join("\n"))?.elapsed).toBeNull()
  const incomplete = analyzeTrace([unknown, early].join("\n"))
  expect(incomplete?.hops[1]?.delay).toBeNull()
  expect(incomplete?.elapsed).toBeNull()
})

test("keeps quoted SMTP mailbox contents separate from trace clauses", () => {
  const trace = analyzeTrace(
    'Received: from sender.example by relay.example for <"test with ESMTPS here"@example.net>; Tue, 1 Dec 2026 10:00:00 +0000'
  )
  expect(trace?.hops[0]).toMatchObject({
    from: "sender.example",
    by: "relay.example",
    via: "",
    at: Date.UTC(2026, 11, 1, 10),
  })
})
