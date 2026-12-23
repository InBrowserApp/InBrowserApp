import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Calculator from "./client"
import { estimate, examples } from "./core/wallpaper"
import m from "./messages/en.json"

afterEach(cleanup)
function calc(values: Partial<typeof examples.cm>, room = false, lang = "en") {
  return estimate({ ...examples.cm, ...values }, room, lang)
}
test("rounds up per wall, then pools full drops from all rolls", () => {
  expect(calc({})).toMatchObject({
    rolls: "2",
    strips: "8",
    cut: "250",
    perRoll: "4",
  })
  expect(calc({ repeat: "64" })).toMatchObject({
    rolls: "3",
    strips: "8",
    cut: "250",
    spacing: "256",
    perRoll: "3",
  })
  expect(calc({ width: "54", length: "55" }, true)).toMatchObject({
    rolls: "2",
    strips: "8",
  })
  expect(calc({ repeat: "64" }, true)).toMatchObject({
    rolls: "10",
    strips: "28",
  })
})
test("preserves decimal thresholds with local separators and native digits", () => {
  expect(
    calc(
      {
        height: "0,2",
        trim: "0,1",
        repeat: "0,1",
        rollLength: "0,9",
        width: "2,1",
        rollWidth: "0,7",
      },
      false,
      "de"
    )
  ).toMatchObject({ cut: "0,3", perRoll: "3", strips: "3", rolls: "1" })
  expect(
    calc(
      { height: "٠٫٣", trim: "", repeat: "", rollLength: "٠٫٩" },
      false,
      "ar"
    ).perRoll
  ).toBe((3).toLocaleString("ar"))
  expect(calc({ height: "240.0000001", repeat: "50" }).spacing).toBe("300")
})
test("reports impossible cuts without suggesting any order", () => {
  expect(calc({ rollLength: "" })).toMatchObject({
    cut: "250",
    perRoll: undefined,
    rolls: undefined,
  })
  expect(calc({ rollLength: "249.99", repeat: "64" })).toMatchObject({
    short: true,
    cut: "250",
    spacing: "256",
    perRoll: "0",
    rolls: undefined,
  })
  expect(
    calc({ width: "", length: "", height: "", rollLength: "" }, true).errors
  ).toEqual({})
  expect(
    calc(
      {
        width: "0",
        height: "oops",
        length: "1e5",
        rollLength: "1234567890123",
        trim: "-1",
        repeat: "-2",
      },
      true
    ).errors
  ).toEqual({
    width: "positive",
    height: "invalid",
    length: "invalid",
    rollLength: "invalid",
    trim: "nonnegative",
    repeat: "nonnegative",
  })
  expect(calc({ length: "" }, true).rolls).toBeUndefined()
  expect(calc({ rollWidth: "-1" }).strips).toBeUndefined()
})
test("keeps unit inputs separate and drops errors from hidden fields", () => {
  render(<Calculator messages={m} lang="en" />)
  const value = () => screen.getByText(m.rolls).nextElementSibling?.textContent
  const click = (label: string) =>
    fireEvent.click(screen.getByRole("button", { name: label }))
  const edit = (label: string, text: string) =>
    fireEvent.change(screen.getByLabelText(label + " (cm)"), {
      target: { value: text },
    })
  edit(m.repeat, "6\u202e4")
  expect(screen.getByDisplayValue("64")).toBeTruthy()
  expect(value()).toBe("3")
  click(m.room)
  expect(value()).toBe("10")
  edit(m.length, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(value()).toBe("—")
  click(m.wall)
  expect(value()).toBe("3")
  click("in")
  expect(screen.getByText("100 in")).toBeTruthy()
  click("cm")
  expect(value()).toBe("3")
  edit(m.rollLength, "249.99")
  expect(screen.getByRole("alert").textContent).toBe(m.short)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
})

test("allows the last strip to end before the next repeat", () => {
  for (const [rollLength, perRoll] of [
    ["250", "1"],
    ["255", "1"],
    ["505.99", "1"],
    ["506", "2"],
  ] as const) {
    expect(calc({ rollLength, repeat: "64" }).perRoll).toBe(perRoll)
  }
  expect(calc({ height: "226", repeat: "64" })).toMatchObject({
    rolls: "2",
    cut: "236",
    spacing: "256",
    perRoll: "4",
  })
})
