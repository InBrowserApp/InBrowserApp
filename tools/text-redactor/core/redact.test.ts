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
