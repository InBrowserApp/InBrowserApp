import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Calculator from "./client"
import { blank, example, calculate, type Counts } from "./core/batting"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const solve = (input: Partial<Counts>, lang = "en") =>
  calculate({ ...blank, ...input }, lang)
test("counts each hit once and weights extra bases", () => {
  expect(solve(example).result).toEqual({
    avg: ".300",
    obp: ".372",
    slg: ".490",
    ops: ".862",
    singles: "19",
    tb: "49",
  })
  expect(solve({ ab: "1", h: "1", hr: "1" }).result).toMatchObject({
    avg: "1.000",
    slg: "4.000",
    ops: "5.000",
    singles: "0",
  })
})
test("rounds OPS only after adding, supports local digits and rounds ties up", () => {
  expect(solve({ ab: "６", h: "１", bb: "1" }).result).toMatchObject({
    slg: ".167",
    obp: ".286",
    ops: ".452",
  })
  expect(solve({ ab: "١٦", h: "١" }, "ar").result!.avg).toBe(".063")
})
test("a walk alone has an OBP, but no batting average or slugging", () => {
  expect(solve({ ab: "0", h: "0", bb: "1" }).result).toMatchObject({
    avg: "—",
    obp: "1.000",
    slg: "—",
    ops: "—",
  })
  expect(solve({ ab: "0", h: "0", sf: "1" }).result).toMatchObject({
    avg: "—",
    obp: ".000",
    ops: "—",
  })
  expect(solve({ ab: "0", h: "0" }).result!.obp).toBe("—")
  expect(solve({ ab: "1", h: "0" }).result!.avg).toBe(".000")
})
test("validates official at-bats, hits and extra-base hit counts", () => {
  for (const ab of ["-1", "1.2", "3e4", "10000000", "4".repeat(19)])
    expect(solve({ ab, h: "0" }).error).toBe("invalid")
  expect(solve({ ab: "1" }).error).toBe("missing")
  expect(solve({ ab: "1", h: "2" }).error).toBe("hitsError")
  expect(solve({ ...example, hr: "23" }).error).toBe("extraError")
})
test("loads an example, copies stats, recovers and clears", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (field: string, value: string) =>
    fireEvent.change(screen.getByLabelText(field), { target: { value } })
  click(m.example)
  screen.getByText(".300/.372/.490")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("OPS: .862"))
  edit("Hits (H)", "101")
  screen.getByText(m.hitsError)
  expect(screen.queryByRole("button", { name: m.copy })).toBeNull()
  click(m.clear)
  screen.getByText(m.missing)
  edit("At-bats (AB)", "0")
  edit("Hits (H)", "0")
  screen.getByText(m.undefined)
  click(m.copy)
  expect(writeText).toHaveBeenLastCalledWith(
    expect.stringContaining(m.undefined)
  )
})
