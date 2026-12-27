import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { calculate, type Inputs } from "./sensitivity"
import Tool from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
const run = (patch: Partial<Inputs> = {}, lang = "en") =>
  calculate(
    {
      source: "VALORANT",
      sensitivity: "0.33",
      dpi: "800",
      target: "",
      distance: "",
      desired: "800",
      ...patch,
    },
    lang
  )
test("matches full turns across different yaw scales and mouse DPI", () => {
  expect(run().travel).toBe("49.48")
  expect(run().settings?.map((v) => v.copy)).toEqual([
    "0.33",
    "1.05",
    "1.05",
    "3.5",
    "1.05",
  ])
  expect(run({ target: "1,600" }).settings?.[1]?.copy).toBe("0.525")
  expect(
    run({ source: "Overwatch 2", sensitivity: "3.5" }).settings?.[0]?.copy
  ).toBe("0.33")
})
test("uses measured travel independently of hidden game settings", () => {
  const r = run({
    source: "measured",
    target: "-1",
    sensitivity: "bad",
    distance: "25.4",
  })
  expect(r.errors.size).toBe(0)
  expect(r.settings?.[1]?.copy).toBe("2.045454545")
  expect(run({ source: "measured" }).settings).toBeUndefined()
})
test("validates positive settings and accepts both localized and game decimals", () => {
  for (const sensitivity of ["0", "-0.01", "1e20", "a", "1".repeat(33)])
    expect(run({ sensitivity }).errors.has("sensitivity")).toBe(true)
  expect(run({ dpi: "" }).settings).toBeUndefined()
  expect(run({ target: "-1" }).settings).toBeUndefined()
  expect(run({ sensitivity: "0,33" }, "de").settings?.[1]).toMatchObject({
    copy: "1.05",
    display: "1,05",
  })
  expect(run({}, "de").settings?.[1]?.copy).toBe("1.05")
  expect(
    run({ sensitivity: "٠٫٣٣", dpi: "٨٠٠" }, "ar").settings?.[1]?.copy
  ).toBe("1.05")
})
test("copies a setting, removes invalid results, switches modes and resets", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Tool lang="de" messages={m} />)
  const edit = (key: string, value: string) =>
    fireEvent.change(
      key === m.source
        ? screen.getByRole("combobox")
        : screen.getByLabelText(key),
      { target: { value } }
    )
  edit(m.target, "1600")
  expect(screen.getAllByText("0,525")).toHaveLength(3)
  fireEvent.click(
    screen.getByRole("button", { name: m.copy + " · Counter-Strike 2" })
  )
  await vi.waitFor(() => expect(copy).toHaveBeenCalledWith("0.525"))
  edit(m.sensitivity, "0")
  screen.getByText(m.positive)
  screen.getByText(m.missing)
  expect(screen.queryByText("0,525")).toBeNull()
  edit(m.source, "measured")
  edit(m.distance, "25,4")
  screen.getByText("25,4 cm")
  screen.getByDisplayValue("1600")
  edit(m.desired, "")
  screen.getByText("25,4 cm")
  expect(screen.queryByText(m.results)).toBeNull()
  edit(m.desired, "1200")
  edit(m.source, "VALORANT")
  screen.getByDisplayValue("800")
  edit(m.sensitivity, "0.33")
  edit(m.target, "-1")
  screen.getByText("49,48 cm")
  expect(screen.queryByText(m.results)).toBeNull()
  edit(m.source, "measured")
  screen.getByDisplayValue("1200")
  fireEvent.click(screen.getByRole("button", { name: m.reset }))
  edit(m.source, "measured")
  screen.getByDisplayValue("800")
  edit(m.source, "VALORANT")
  screen.getByText("49,48 cm")
})
