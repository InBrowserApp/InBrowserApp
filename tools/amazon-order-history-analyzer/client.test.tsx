import { afterEach, test, vi, expect } from "vitest"
import {
  render,
  screen,
  fireEvent,
  cleanup,
  waitFor,
} from "@testing-library/react"
import { parse, report, type Result } from "./core/stats"
import { example } from "./example"
import Client from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function read(text: string) {
  const data = parse(text)
  if (typeof data === "string") throw Error(data)
  return data
}
test("counts one order per ID, keeps currencies separate and sums line totals once", () => {
  const data = read("\uFEFF" + example)
  expect(data.canceled).toBe(1)
  const usd = data.currencies.get("USD")!
  expect(report(usd, "").total).toEqual({
    orders: 3,
    total: 597500n,
    largest: 347500n,
  })
  const y = report(usd, "2025")
  expect(y.total).toEqual({ orders: 2, total: 250000n, largest: 200000n })
  expect(y.rows.map(([k]) => k)).toEqual(["2025-02", "2025-04"])
  expect(report(data.currencies.get("EUR")!, "").total.total).toBe(180000n)
})
const h = "Order ID,Order Date,Currency,Total Amount"
const row = "A,2024-02-29,usd,0.0001"
test("handles changed column order, embedded commas, newlines and skipped rows", () => {
  const data = read(
    [
      h + ",Shipment Status,Product Name",
      row + ',Shipped,"x,y\nz"',
      row + ",Canceled,x",
      row + ",Shipped,x",
      "B,2024-02-30,EUR,7,,x",
      "C,2024-09-30,EUR,NA,,x",
    ].join("\r\n")
  )
  expect(data).toMatchObject({ skipped: 2, canceled: 1 })
  expect(report(data.currencies.get("USD")!, "").total.total).toBe(2n)
  expect(
    read("Currency,Total Amount,Order ID,Order Date\nUSD,0,A,2024-01-02")
      .currencies.size
  ).toBe(1)
})
test("rejects ambiguous headers, broken rows and inconsistent dates", () => {
  for (const text of [
    "",
    "missing",
    h + ",Order Date",
    h + "\nA,B",
    h + '\n"open',
    h + "\n" + row + "\n" + row.replace("2024", "2028"),
  ])
    expect(parse(text)).toBe("invalid")
  expect(parse(h)).toBe("empty")
  expect(parse(h + "\n" + (row + "\n").repeat(100001))).toBe("limit")
  const many = Array.from({ length: 51 }, (_, i) =>
    row.replace(
      "usd",
      "A" + String.fromCharCode(65 + Math.floor(i / 26), 65 + (i % 26))
    )
  )
  expect(parse([h, ...many].join("\n"))).toBe("limit")
})
test("filters, resets incompatible selections, copies and replaces a result", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(f: File) {
        this.onmessage(
          new MessageEvent("message", { data: parse(await f.text()) })
        )
      }
      terminate() {}
    }
  )
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText("59.75 USD")
  const [currency, year] = screen.getAllByRole("combobox")
  fireEvent.change(year!, { target: { value: "2025" } })
  screen.getByText("February")
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("25.00 USD"))
  )
  expect(writeText.mock.calls[0]![0]).not.toContain("Notebook")
  fireEvent.change(currency!, { target: { value: "EUR" } })
  expect(year).toHaveProperty("value", "")
  fireEvent.change(container.querySelector("input")!, {
    target: { files: [new File(["bad"], "bad.csv")] },
  })
  await screen.findByText(m.invalid)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement?.textContent).toContain(m.chooseFile)
})
test("keeps the skipped count and RTL amounts in the copy", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      postMessage() {
        this.onmessage(
          new MessageEvent("message", { data: parse(h + "\n" + row + "\n,,,") })
        )
      }
      terminate() {}
    }
  )
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  fireEvent.click(await screen.findByText(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("\u20660.0001 USD\u2069")
    )
  )
  expect(writeText.mock.calls[0]![0]).toContain(m.skipped)
})
test("allows clearing an error when the worker cannot start", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.queryByRole("alert")).toBeNull()
})
test("bounds malformed CSV width and checks ASCII currency codes before uppercasing", () => {
  expect(parse(",".repeat(65537))).toBe("invalid")
  expect(parse(h + ",".repeat(256))).toBe("invalid")
  const data = read(
    [h, row, row.replace("usd", "uſd"), row.replace("usd", "uß")].join("\n")
  )
  expect(data.skipped).toBe(2)
  expect(report(data.currencies.get("USD")!, "").total.total).toBe(1n)
})
