import { describe, expect, it } from "vitest"

import { informationTypes, redactText } from "./redact"

const tokens = {
  email: "[EMAIL]",
  phone: "[PHONE]",
  ip: "[IP]",
  card: "[CARD]",
  custom: "[CUSTOM]",
}

describe("redactText", () => {
  it("replaces common cases with typed placeholders and preserves formatting", () => {
    const input =
      "From <demo+sample@example.com>\r\n Phone +1 202-555-0148.\nIP 192.0.2.24, [2001:db8::a]:443\nCard 4111-1111-1111-1111. "
    expect(redactText(input, informationTypes, "", tokens)).toEqual({
      text: "From <[EMAIL]>\r\n Phone [PHONE].\nIP [IP], [[IP]]:443\nCard [CARD]. ",
      count: 5,
    })
  })

  it("redacts compressed, mapped, and scoped IPv6 hosts as complete units", () => {
    const input = "From ::1, ::ffff:192.0.2.1 and [fe80::2%eth0]."
    expect(redactText(input, ["ip"], "", tokens)).toEqual({
      text: "From [IP], [IP] and [[IP]].",
      count: 3,
    })
  })

  it("preserves colon labels around valid IPv6 addresses in logs", () => {
    const input =
      "IP:2001:db8::1 addr:fe80::1%eth0 IP:::1 IP:::ffff:192.0.2.24."
    expect(redactText(input, ["ip"], "", tokens)).toEqual({
      text: "IP:[IP] addr:[IP] IP:[IP] IP:[IP].",
      count: 4,
    })
    expect(redactText("1:2:3:4:5:6:7:8:9", ["ip"], "", tokens).count).toBe(0)
    expect(
      redactText(`${"ffff:".repeat(12)}:1`, ["ip"], "", tokens).count
    ).toBe(0)
  })

  it("redacts complete emails containing apostrophes, exclamation marks, and internationalized domains", () => {
    const input =
      "'o'connor@example.com', o’connor@example.com, user!alerts@example.com and e\u0301@example.xn--p1ai"
    expect(redactText(input, ["email"], "", tokens)).toEqual({
      text: "'[EMAIL]', [EMAIL], [EMAIL] and [EMAIL]",
      count: 4,
    })
  })

  it("leaves similar non-matches and disabled categories unchanged", () => {
    const input =
      "Name demo@example.com, local (202) 555-0148, IP 192.0.2.999 1:00:00, ::badfinish, card 4111 1111 1111 1112."
    expect(redactText(input, ["phone", "ip", "card"], "", tokens)).toEqual({
      text: input,
      count: 0,
    })
  })

  it("checks card digits after removing the specified separators", () => {
    expect(
      redactText(
        "Card 5555 5555 5555 4444, ID 5555555555554443",
        ["card"],
        "",
        tokens
      )
    ).toEqual({ text: "Card [CARD], ID 5555555555554443", count: 1 })
  })

  it("keeps adjacent expiry dates when masking compact and formatted card numbers", () => {
    const input =
      "Reference 12 4111 1111 1111 1111 12/29\n4111111111111111 12/29\n3782\u00a0822463\u202f10005 12/29\n4111  1111  1111  1111 12/29"
    expect(redactText(input, ["card"], "", tokens)).toEqual({
      text: "Reference 12 [CARD] 12/29\n[CARD] 12/29\n[CARD] 12/29\n[CARD] 12/29",
      count: 4,
    })
  })

  it("handles Unicode offsets and literal, case-sensitive phrases within other words", () => {
    expect(
      redactText(
        "🚀 ID Alpha.alpha; Project [Atlas] / Project [Atlas]",
        [],
        " alpha\r\n[Atlas]\n[Atlas]\n",
        tokens
      )
    ).toEqual({
      text: "🚀 ID Alpha.[CUSTOM]; Project [CUSTOM] / Project [CUSTOM]",
      count: 3,
    })
  })

  it("redacts every match in an excerpt with repeated requests", () => {
    const input =
      "request=12 origin=192.0.2.24 user=demo@example.com status=OK\n"
    const expected = "request=12 origin=[IP] user=[EMAIL] status=OK\n"
    expect(redactText(input.repeat(500), informationTypes, "", tokens)).toEqual(
      {
        text: expected.repeat(500),
        count: 1000,
      }
    )
  })

  it("redacts the full union of overlapping matches while keeping adjacent matches distinct", () => {
    expect(
      redactText(
        "demo@example.com log; abcd; AABB",
        ["email"],
        "@example.com log\nab\nbcd\nAA\nBB",
        tokens
      )
    ).toEqual({
      text: "[EMAIL]; [CUSTOM]; [CUSTOM][CUSTOM]",
      count: 4,
    })
  })

  it("keeps the placeholder for the longest match beginning at the same position", () => {
    expect(
      redactText(
        "demo@example.com in ticket",
        ["email"],
        "demo@example.com in",
        tokens
      )
    ).toEqual({
      text: "[CUSTOM] ticket",
      count: 1,
    })
  })
})
