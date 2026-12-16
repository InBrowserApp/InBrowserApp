import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { mix, parseHex } from "./core/mix"
import Mixer from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("interpolates encoded and linear light channels and preserves endpoints", () => {
  const black = parseHex("000")!,
    white = parseHex(" #Fff ")!
  expect(mix(black, white, 50, false).HEX).toBe("#808080")
  expect(mix(black, white, 50, true).HEX).toBe("#BCBCBC")
  expect(mix(black, parseHex("010305")!, 50, true).HEX).toBe("#010203")
  expect(mix(black, parseHex("0B0B0B")!, 10, true).HEX).toBe("#010101")
  for (const percent of [0, 100]) {
    expect(mix(black, white, percent, true).HEX).toBe(
      percent ? white.hex : black.hex
    )
  }
  for (const invalid of ["#abcd", "abcxyz", "", "00000080", "##abc"])
    expect(parseHex(invalid)).toBeNull()
})

const change = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))

test("copies the displayed mix and updates ratios and methods", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Mixer lang="en" messages={m} />)
  change(m.first, "f00")
  change(m.pickSecond, "#0000ff")
  expect(screen.getByText("#800080", { selector: "code" })).toBeTruthy()
  click("Copy HEX")
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith("#800080")
  click("Use 25% of the second color · #BF0040")
  click("Copy CSS")
  expect(writeText).toHaveBeenCalledWith(
    "color-mix(in srgb, #FF0000 75%, #0000FF 25%)"
  )
  fireEvent.change(screen.getByRole("slider"), { target: { value: "50" } })
  click(m.linear)
  expect(
    screen.getByText("color-mix(in srgb-linear, #FF0000 50%, #0000FF 50%)")
  ).toBeTruthy()
  click("Copy RGB")
  expect(writeText).toHaveBeenCalledWith("rgb(188, 0, 188)")
  await screen.findByText(m.copied)
})

test("preserves invalid edits and hides outdated values until corrected", () => {
  render(<Mixer lang="en" messages={m} />)
  change(m.first, "zz")
  change(m.pickFirst, "#00bbcc")
  change(m.second, "#abcd")
  expect(screen.getByLabelText(m.first)).toHaveProperty("value", "#00BBCC")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryByText("Copy HEX")).toBeNull()
  change(m.second, "abc")
  expect(screen.getByText("rgb(85, 187, 204)")).toBeTruthy()
})

test("localizes the displayed share while preserving CSS percent syntax", () => {
  render(<Mixer lang="tr" messages={m} />)
  expect(screen.getByRole("slider").getAttribute("aria-valuetext")).toBe("%50")
  expect(screen.getByText(/^color-mix/).textContent).toContain("50%")
})
