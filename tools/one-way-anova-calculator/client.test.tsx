import { example } from "./core/anova"
import { afterEach, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
it("shows the sample, clears stale tables and guides input", () => {
  render(<Client lang="en" messages={m} />)
  const input = screen.getByLabelText(m.input)
  const change = (value: string) =>
    fireEvent.change(input, { target: { value } })
  const status = screen.getByRole("status")
  expect(status.textContent).toBe(m.empty)
  fireEvent.click(screen.getByText(m.example))
  expect(document.activeElement).toBe(input)
  expect(status.textContent).toContain("0.008")
  expect(screen.getAllByRole("table")).toHaveLength(2)
  change("1 2\n3 x")
  screen.getByText(m.invalid.replace("{row}", "2").replace("{column}", "2"))
  expect(screen.queryByRole("table")).toBeNull()
  expect(screen.queryByText(m.copy)).toBeNull()
  change("1 2")
  expect(status.textContent).toBe(m.few)
  change("1 2\n1 2")
  screen.getByText(m.constant)
  change("1".repeat(33))
  screen.getByText(m.limit)
  change("0 3.042435\n1 4.042435")
  expect(status.textContent).toContain("0.049999")
  change("0 1000000000\n1 1000000001\n2 1000000002")
  expect(status.textContent).toContain("< 1E-12")
  fireEvent.click(screen.getByText(m.clear))
  expect(status.textContent).toBe(m.empty)
})

it("retains distinct large group means in the results and copied table", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  try {
    render(<Client lang="en" messages={m} />)
    const base = 10n ** 30n
    const input = example.replace(/\d/g, (d) => String(base + BigInt(d)))
    fireEvent.change(screen.getByLabelText(m.input), {
      target: { value: input },
    })
    fireEvent.click(screen.getByText(m.copy))
    await screen.findByText(m.copied)
    for (const delta of [2n, 4n, 6n]) {
      const mean = (base + delta).toLocaleString("en")
      screen.getByText(mean)
      expect(writeText).toHaveBeenCalledWith(expect.stringContaining(mean))
    }
  } finally {
    vi.unstubAllGlobals()
  }
})
