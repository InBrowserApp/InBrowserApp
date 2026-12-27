import { afterEach, expect, test, vi } from "vitest"
import {
  cleanup,
  render,
  fireEvent,
  screen,
  waitFor,
} from "@testing-library/react"
import Client from "./client"
import { calculate, example, format, type Beam } from "./core/beam"
import m from "./messages/en.json"
afterEach(cleanup)
function values(beam: Beam, lang = "en") {
  const data = calculate(beam, lang)
  if (data.kind !== "valid") throw Error(data.kind)
  return [data.left, data.right, data.total, data.aboutA, data.aboutB].map(
    (n) => format(n, lang)
  )
}
test("uses the centroid of the uniform load and balances both moments", () => {
  expect(values(example)).toEqual(["14", "10", "24", "60", "84"])
  expect(values({ ...example, points: [] })).toEqual([
    "6",
    "6",
    "12",
    "36",
    "36",
  ])
  expect(
    values({
      ...example,
      uniform: "",
      points: [
        { force: "7", distance: "1" },
        { force: "7", distance: "5" },
      ],
    })
  ).toEqual(["7", "7", "14", "42", "42"])
})
test("retains tiny reactions beside much larger loads at a support", () => {
  expect(
    values({
      span: "1",
      uniform: "",
      points: [
        { force: "1e20", distance: "1" },
        { force: "1", distance: "0.99999999999999999999" },
      ],
    }).slice(0, 2)
  ).toEqual(["1e-20", "1e+20"])
})
test("parses localized decimals and native digits", () => {
  expect(
    values({ span: "2,5", uniform: "1,2", points: [] }, "de").slice(0, 2)
  ).toEqual(["1,5", "1,5"])
  expect(
    values(
      {
        span: "６",
        uniform: "２",
        points: [{ force: "１２", distance: "２" }],
      },
      "ja"
    )
  ).toEqual(values(example))
  expect(calculate({ span: "٦", uniform: "٢", points: [] }, "ar").kind).toBe(
    "valid"
  )
})
test("rejects malformed inputs and incomplete or out-of-span loads", () => {
  const kind = (patch: Partial<Beam>) =>
    calculate({ ...example, ...patch }, "en").kind
  for (const span of ["0", "-1", "1".repeat(49), "bad"])
    expect(kind({ span })).toBe("badSpan")
  for (const uniform of ["-1", "x"])
    expect(kind({ uniform })).toBe("badUniform")
  for (const force of ["-1", "0", ""])
    expect(kind({ points: [{ force, distance: "2" }] })).toBe("badForce")
  for (const distance of ["-1", "7", ""])
    expect(kind({ points: [{ force: "2", distance }] })).toBe("badDistance")
  expect(
    kind({ span: "", uniform: "", points: [{ force: "", distance: "1" }] })
  ).toBe("badSpan")
  expect(kind({ points: [], uniform: "0" })).toBe("empty")
})
test("updates the diagram, removes invalid results and restores the example", () => {
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (index: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[index]!, {
      target: { value },
    })
  const status = () => screen.getByRole("status").textContent
  expect(status()).toContain("14 kN")
  click(m.add)
  change(4, "3")
  expect(screen.getByRole("alert").textContent).toBe(m.badDistance)
  expect(screen.queryByText(m.copy)).toBeNull()
  change(5, "6")
  expect(status()).toContain("13 kN")
  click("Remove load 1")
  change(1, "")
  expect(status()).toContain("0 kN")
  change(3, "0")
  expect(status()).toContain("3 kN")
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "lbf/ft" },
  })
  expect(status()).toContain("3 lbf")
  click(m.clear)
  expect(status()).toBe(m.empty)
  change(0, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.badSpan)
  change(0, "5")
  change(1, "1")
  expect(status()).toContain("2.5 lbf")
  click(m.example)
  expect(status()).toContain("14 kN")
})
test("rejects superscripts without merging digits and rounds before binary conversion", () => {
  const loaded = (force: string) => ({
    span: "1",
    uniform: "",
    points: [{ force, distance: "0" }],
  })
  expect(calculate(loaded("10³"), "en").kind).toBe("badForce")
  expect(values(loaded("1e3"))[0]).toBe("1000")
  expect(values(loaded("1.23456789049999999"))[0]).toBe("1.23456789")
})
test("combines coincident diagram arrows and preserves relative load sizes", () => {
  const result = calculate(
    {
      ...example,
      points: [
        { force: "2", distance: "3" },
        { force: "4", distance: "3" },
        { force: "9", distance: "0" },
      ],
    },
    "en"
  )
  if (result.kind !== "valid") throw Error(result.kind)
  expect(result.loads.size).toBe(2)
  expect(result.loads.get(0.5)?.toString()).toBe("6")
})

test("focuses new rows, marks incomplete loads and copies the moment context", async () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.add))
  const fields = screen.getAllByRole("textbox")
  await waitFor(() => expect(document.activeElement).toBe(fields[4]))
  fireEvent.change(fields[5]!, { target: { value: "2" } })
  expect(screen.getByRole("alert").textContent).toBe(m.badForce)
  fireEvent.change(fields[4]!, { target: { value: "3" } })
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  try {
    fireEvent.click(screen.getByText(m.copy))
    await screen.findByText(m.copied)
    expect(copy).toHaveBeenCalledWith(
      expect.stringContaining(m.moments + "\nM_A = 66 kN·m")
    )
  } finally {
    copy.mockRestore()
  }
})
