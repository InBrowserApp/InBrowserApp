import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import Maker from "./client"
import { prepare } from "./core/awards"
import m from "./messages/en.json"

const details = { title: "Achievement", reason: "", issuer: "" }
beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    measureText: (value: string) => ({ width: value.length * 50 }),
  } as CanvasRenderingContext2D)
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
test("keeps names and duplicates in print order and fits long lines", () => {
  const result = prepare(
    ' River, Alex \r\n\n"Sam ""Jo"" Lee"\nRiver, Alex\n' + "A".repeat(40),
    details
  )
  expect(result.recipients?.map((r) => r.name)).toEqual([
    "River, Alex",
    'Sam "Jo" Lee',
    "River, Alex",
    "A".repeat(40),
  ])
  expect(result.recipients?.[3]?.size).toBe(46)
  expect(prepare("B\n".repeat(100), details).recipients).toHaveLength(100)
})
test("does not print partial batches or split a quoted multiline name", () => {
  for (const row of ['"Alex\nLee"', '""', "Alex\tLee"])
    expect(prepare("A\n\n" + row, details)).toEqual({
      error: "invalid",
      line: 3,
    })
  expect(prepare("A\n" + "B".repeat(55), details)).toEqual({
    error: "long",
    line: 2,
  })
  for (const names of ["a\n".repeat(101), "a".repeat(20001)])
    expect(prepare(names, details).error).toBe("limit")
  expect(prepare("A", { ...details, title: "\u200b " }).error).toBe("required")
  for (const field of ["title", "reason", "issuer"])
    expect(prepare("A", { ...details, [field]: "W".repeat(100) })).toEqual({
      error: "shorten",
      field,
    })
})
const button = (name: string) => screen.getByRole("button", { name })
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("previews the selected certificate and prints every name without sample content", () => {
  vi.stubGlobal("print", vi.fn())
  render(<Maker lang="en" messages={m} />)
  expect(button(m.print)).toHaveProperty("disabled", true)
  expect(document.querySelector(".award-print")).toBeNull()
  fireEvent.click(button(m.example))
  fireEvent.click(button(m.next))
  expect(screen.getByRole("img").getAttribute("aria-label")).toContain(
    "Daniel Reyes"
  )
  fireEvent.click(button(m.previous))
  change(m.names, "A & B\n<text>\nAda")
  change(m.paper, "letter")
  change(m.color, "red")
  change(m.issuer, "Art club")
  const sheets = document.querySelectorAll(".award-sheet")
  expect(sheets).toHaveLength(3)
  expect(sheets[1]?.textContent).toContain("<text>")
  expect(sheets[2]?.textContent).toContain("Art club")
  expect(sheets[0]?.textContent).not.toContain(m.sampleReason)
  expect(
    document.querySelector(".award-print")?.getAttribute("data-paper")
  ).toBe("letter")
  fireEvent.click(button(m.print))
  expect(window.print).toHaveBeenCalledOnce()
  change(m.title, "")
  expect(screen.getByRole("alert").textContent).toBe(m.required)
  expect(document.querySelector(".award-print")).toBeNull()
  change(m.title, "Club award")
  fireEvent.click(button(m.clear))
  expect(button(m.print)).toHaveProperty("disabled", true)
  expect(screen.getByLabelText(m.issuer)).toHaveProperty("value", "Art club")
})

test("only prints demo details when the example was loaded", () => {
  render(<Maker lang="en" messages={m} />)
  const issuer = screen.getByLabelText(m.issuer)
  expect(issuer).toHaveProperty("value", "")
  change(m.names, "\u200b")
  expect(button(m.print)).toHaveProperty("disabled", true)
  expect(screen.getByRole("img").textContent).toContain(m.sampleIssuer)
  fireEvent.click(button(m.example))
  change(m.names, m.sampleNames + "\n")
  expect(document.querySelector(".award-sheet")?.textContent).toContain(
    m.sampleIssuer
  )
  fireEvent.click(button(m.clear))
  change(m.names, m.sampleNames)
  expect(document.querySelector(".award-sheet")?.textContent).not.toContain(
    m.sampleIssuer
  )
  fireEvent.click(button(m.clear))
  change(m.issuer, "Town Hall")
  change(m.names, "A")
  expect(document.querySelector(".award-sheet")?.textContent).toContain(
    "Town Hall"
  )
})
