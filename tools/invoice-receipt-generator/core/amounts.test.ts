import { describe, expect, it } from "vitest"

import { parseAmount, readLine, totalLines, zero } from "./amounts"

const draft = { id: 1, description: "", quantity: "1", unitPrice: "" }

describe("invoice and receipt totals", () => {
  it("ignores a blank editor row, including localized digits", () => {
    expect(readLine(draft, "en")).toEqual({
      started: false,
      invalidQuantity: false,
      invalidPrice: false,
      line: null,
    })
    expect(readLine({ ...draft, quantity: "١" }, "ar").started).toBe(false)
    expect(readLine({ ...draft, quantity: "" }, "en").started).toBe(false)
    expect(readLine({ ...draft, quantity: "2" }, "en").started).toBe(true)
  })

  it("requires a description, positive quantity and nonnegative price", () => {
    expect(readLine({ ...draft, description: " A " }, "en").line).toBeNull()
    expect(readLine({ ...draft, unitPrice: "1.50" }, "en").started).toBe(true)
    expect(
      readLine(
        { ...draft, description: "A", quantity: "-1", unitPrice: "10" },
        "en"
      ).invalidQuantity
    ).toBe(true)
    expect(
      readLine({ ...draft, description: "A", unitPrice: "-10" }, "en")
        .invalidPrice
    ).toBe(true)
    expect(
      readLine(
        { ...draft, description: "A", unitPrice: "0" },
        "en"
      ).line?.unitPrice.isZero()
    ).toBe(true)
  })

  it("calculates the worked document example with an exact tax subtotal", () => {
    const rows = [
      readLine(
        { ...draft, description: "Design", quantity: "2", unitPrice: "50" },
        "en"
      ).line!,
      readLine({ ...draft, id: 2, description: "Setup", unitPrice: "25" }, "en")
        .line!,
    ]
    const totals = totalLines(rows, parseAmount("10", "en")!, 2)
    expect(totals.lines.map((line) => line.amount.toFixed(2))).toEqual([
      "100.00",
      "25.00",
    ])
    expect(totals.subtotal.toFixed(2)).toBe("125.00")
    expect(totals.tax.toFixed(2)).toBe("12.50")
    expect(totals.total.toFixed(2)).toBe("137.50")
  })

  it("rounds lines before applying tax at the requested currency precision", () => {
    const low = readLine(
      { ...draft, description: "A", unitPrice: "0,005" },
      "de"
    ).line!
    expect(totalLines([low, low], zero, 2).total.toFixed(2)).toBe("0.02")
    const yen = readLine(
      { ...draft, description: "A", unitPrice: "100.5" },
      "en"
    ).line!
    expect(
      totalLines([yen], parseAmount("10", "en")!, 0).total.toFixed(0)
    ).toBe("111")
    expect(totalLines([low, low], zero, 3).total.toFixed(3)).toBe("0.010")
  })
})
