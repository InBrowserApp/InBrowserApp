import { renderToString } from "react-dom/server"
import { afterEach, expect, it } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Tool from "./client"
import { mcnemar } from "./core/mcnemar"
import m from "./messages/en.json"

afterEach(cleanup)

it("includes both symmetric tails without overlapping the central mass", () => {
  expect(mcnemar(2, 12)).toEqual({ two: 212n, sum: 16384n })
  expect(mcnemar(12, 2)).toEqual(mcnemar(2, 12))
  expect(mcnemar(0, 0)).toBeNull()
  expect(mcnemar(0, 1)).toEqual({ two: 2n, sum: 2n })
  expect(mcnemar(2, 3)).toEqual({ two: 32n, sum: 32n })
  expect(mcnemar(2, 2)).toEqual({ two: 16n, sum: 16n })
  expect(mcnemar(0, 10000)).toEqual({ two: 2n, sum: 1n << 10000n })
})
const paste = (text: string) =>
  fireEvent.paste(screen.getAllByRole("textbox")[2]!, {
    clipboardData: { getData: () => text },
  })
const value = (label: string) =>
  screen.getByText(label).nextElementSibling?.textContent
it("reports direction and rates with all pairs in the denominator", () => {
  render(<Tool lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(value(m.two)).toBe("0.0129394531")
  expect(value(m.before)).toBe("40%")
  expect(value(m.after)).toBe("60%")
  expect(value(m.total)).toBe("50")
  expect(value(m.discordant)).toBe("14")
  paste("０ １２\n٢ ०")
  expect(value(m.two)).toBe("0.0129394531")
  expect(value(m.lost)).toBe("12")
  expect(value(m.gained)).toBe("2")
  expect(value(m.before)).toBe("85.71%")
  expect(value(m.after)).toBe("14.29%")
})
it("accepts zero margins and distinguishes unchanged from empty and malformed pairs", () => {
  render(<Tool lang="en" messages={m} />)
  paste("0 0\n10 0")
  expect(value(m.two)).toBe("0.001953125")
  paste("3 0\n0 7")
  expect(value(m.two)).toBe("—")
  screen.getByText(m.unchanged)
  expect(value(m.before)).toBe("30%")
  for (const [text, issue] of [
    ["0 0\n0 0", m.zero],
    ["1 2\n3 -4", m.invalid],
    ["1 2\n3 9999", m.limit],
    ["1\t2", m.shape],
  ] as const) {
    paste(text)
    expect(screen.getByRole("alert").textContent).toBe(issue)
    expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
      "disabled",
      true
    )
    expect(screen.queryByText(m.two)).toBeNull()
  }
})

it("keeps early input when the rest of the table is edited after hydration", () => {
  const tool = <Tool lang="en" messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(tool)
  const inputs = screen.getAllByRole<HTMLInputElement>("textbox")
  inputs[0]!.value = "18"
  inputs[1]!.value = "2"
  render(tool, { container, hydrate: true })
  fireEvent.change(inputs[2]!, { target: { value: "12" } })
  fireEvent.change(inputs[3]!, { target: { value: "18" } })
  expect(value(m.two)).toBe("0.0129394531")
})
