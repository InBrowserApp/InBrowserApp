import { describe, expect, it } from "vitest"
import {
  blankPart,
  changeUnit,
  example,
  PART_LIMIT,
  partId,
  solveDraft,
} from "./draft"
import messages from "../messages/en.json"

describe("cut list draft", () => {
  it("loads a complete metric example and converts to inches without changing the plan", () => {
    const metric = example(messages)
    const imperial = changeUnit(metric, "in")
    expect(imperial.stock.length).toBe("96.062992")
    expect(solveDraft(imperial)).toEqual(solveDraft(metric))
    expect(changeUnit(imperial, "mm")).toEqual(metric)
  })

  it("keeps new part dimensions empty when changing units", () => {
    const id = partId(5)
    expect(id).toBe("P05")
    const row = blankPart(id)
    const draft = { ...example(messages), parts: [row] }
    expect(changeUnit(draft, "in").parts).toEqual([row])
    expect(solveDraft(draft)).toEqual({ error: "invalidPart", id })
  })

  it("reads localized decimals and digits without swallowing separators", () => {
    const draft = example(messages)
    const localized = {
      ...draft,
      stock: { ...draft.stock, length: "２４４０", kerf: "٣٫٢" },
      parts: [{ ...draft.parts[0]!, width: "560,5", quantity: "२" }],
    }
    const canonical = {
      ...draft,
      stock: { ...draft.stock, kerf: "3.2" },
      parts: [{ ...draft.parts[0]!, width: "560.5" }],
    }
    expect(solveDraft(localized)).toEqual(solveDraft(canonical))
    for (const kerf of ["3,2.5", "-0.0001", "1 000"]) {
      expect(solveDraft({ ...draft, stock: { ...draft.stock, kerf } })).toEqual(
        { error: "invalidStock" }
      )
    }
  })

  it("reports the correct invalid fields and limits excessive total quantities", () => {
    const draft = example(messages)
    expect(
      solveDraft({ ...draft, stock: { ...draft.stock, length: "0" } })
    ).toEqual({ error: "invalidStock" })
    expect(
      solveDraft({ ...draft, stock: { ...draft.stock, kerf: "1220" } })
    ).toEqual({ error: "invalidStock" })
    expect(solveDraft({ ...draft, parts: [] })).toEqual({ error: "emptyParts" })
    expect(
      solveDraft({ ...draft, parts: [{ ...draft.parts[0]!, quantity: "1.5" }] })
    ).toEqual({ error: "invalidPart", id: "P01" })
    expect(
      solveDraft({
        ...draft,
        parts: [{ ...draft.parts[0]!, quantity: String(PART_LIMIT + 1) }],
      })
    ).toEqual({ error: "tooManyParts" })
  })
})
