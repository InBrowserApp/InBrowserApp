import { renderToString } from "react-dom/server"
import { afterEach, expect, it, vi } from "vitest"
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import RentSplitCalculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
it("updates, copies, validates and resets the monthly breakdown", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<RentSplitCalculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string, i = 0) =>
    fireEvent.change(screen.getAllByLabelText(label)[i]!, { target: { value } })
  change(m.area, "12")
  change(m.area, "")
  click(m.example)
  expect(screen.getByRole("status").textContent).toContain("570.00 × 2")
  change(m.name, "=Garden\tView")
  click(m.copy)
  expect(writeText.mock.calls[0]?.[0]).toContain(
    "'=Garden View\t660.00\t660.00"
  )
  change(m.name, "\u200b＝1+1")
  click(m.copy)
  expect(writeText).toHaveBeenLastCalledWith(
    expect.stringContaining("'\u200b＝1+1\t660.00")
  )
  change(m.name, '"Office')
  click(m.copy)
  expect(writeText).toHaveBeenLastCalledWith(
    expect.stringContaining('"""Office"\t660.00\t660.00\n')
  )
  change(m.people, "1", 1)
  expect(screen.getByText("810.00")).toBeTruthy()
  click(m.add)
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getAllByLabelText(m.area)[2])
  )
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(m.area, "0", 2)
  expect(screen.getByText(m.areaError)).toBeTruthy()
  change(m.area, "4.5", 2)
  click("Remove Room 3")
  change(m.common, "-1")
  expect(screen.getByText(m.commonError)).toBeTruthy()
  change(m.common, "0")
  change(m.rent, "bad")
  expect(screen.getByText(m.moneyError)).toBeTruthy()
  change(m.people, "2", 1)
  change(m.rent, "0.02")
  expect(screen.getByText(m.rounding)).toBeTruthy()
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
})

it("groups equal shares and isolates copied amounts in RTL text", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<RentSplitCalculator lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  fireEvent.change(screen.getAllByLabelText(m.people)[1]!, {
    target: { value: "3" },
  })
  fireEvent.change(screen.getByLabelText(m.rent), { target: { value: "100" } })
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText.mock.calls[0]?.[0]).toContain("\u206622.50 × 3\u2069")
})

it("only enables the form when the first click can be handled", () => {
  const calculator = <RentSplitCalculator lang="en" messages={m} />
  const page = document.createElement("div")
  page.innerHTML = renderToString(calculator)
  expect(page.querySelector("button")?.closest("fieldset")?.disabled).toBe(true)
  render(calculator)
  expect(
    screen.getByRole("button", { name: m.example }).closest("fieldset")
      ?.disabled
  ).toBe(false)
})
