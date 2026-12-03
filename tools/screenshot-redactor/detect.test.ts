import { describe, expect, it } from "vitest"
import { detectCovers } from "./detect"
import { clamp, coverPixels, rectangle } from "./regions"

function words(...values: string[]) {
  return values.map((text, index) => ({
    text,
    bbox: { x0: index * 30, x1: index * 30 + 24, y0: 10, y1: 28 },
  }))
}

describe("screenshot redaction regions", () => {
  it("detects email addresses, phone numbers and labeled orders without retaining values", () => {
    const covers = detectCovers(
      [
        words("Email:", "ada@example.com"),
        words("Phone:", "+1", "(415)", "555-0130"),
        words("Order", "ID", ":", "#", "AB", "-", "12345"),
      ],
      300,
      100
    )
    expect(covers.map(({ kind }) => kind)).toEqual(["email", "phone", "order"])
    expect(covers[0]!.rect).toEqual({
      left: 28 / 300,
      top: 0.08,
      right: 56 / 300,
      bottom: 0.3,
    })
    expect(covers[2]!.rect).toMatchObject({ left: 118 / 300, right: 206 / 300 })
  })

  it("recognizes spaced email tokens and localized labels while avoiding dates", () => {
    expect(
      detectCovers(
        [
          words("écrit", "le", "2026-10-08"),
          words("订单", "编号：", "ＡＢ-１２３４５"),
          words("Número", "de", "pedido:", "81523933"),
          words("ada", "@", "example", ".", "com"),
          words("order", "tracking"),
          words("XYZ-12345678-Z"),
        ],
        300,
        100
      ).map(({ kind }) => kind)
    ).toEqual(["order", "order", "email"])
  })

  it("clamps padding and rounds manual covers outwards in the exported image", () => {
    expect(detectCovers([words("qa@example.org")], 24, 28)[0]!.rect).toEqual({
      left: 0,
      right: 1,
      top: 8 / 28,
      bottom: 1,
    })
    const rect = rectangle({ x: 0.5, y: 0.52 }, { x: 0.1, y: 0.2 })
    expect(coverPixels(rect, 11, 19)).toEqual([1, 3, 5, 7])
    expect([-1, 0.4, 3].map(clamp)).toEqual([0, 0.4, 1])
  })
})
