// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { openInvoice } from "@workspace/e-invoice"
import { invoiceFormatters } from "./format"

vi.mock("@workspace/e-invoice", { spy: true })

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe("e-invoice viewer", () => {
  it("opens an example and displays parties, line items, taxes and the separate balance", async () => {
    render(<Client lang="en" messages={m} />)
    fireEvent.click(screen.getByRole("button", { name: m.example }))
    await screen.findByRole("heading", { name: /RE-2026-0042/ })
    expect(screen.getByText("Linden Bürobedarf GmbH")).toBeTruthy()
    expect(screen.getByText("Nordhafen Studio GmbH")).toBeTruthy()
    expect(
      within(screen.getByRole("table", { name: m.lineItems })).getByText(
        "Dokumentenablage"
      )
    ).toBeTruthy()
    expect(
      within(screen.getByRole("table", { name: m.vatBreakdown })).getByText(
        "€26.60"
      )
    ).toBeTruthy()
    expect(screen.getByText("€209.40")).toBeTruthy()
    expect(screen.getByText("€159.40")).toBeTruthy()
    expect(screen.getByText("Zahlbar innerhalb von 30 Tagen.")).toBeTruthy()
  })

  it("reports read progress and ignores results after replacing a file", async () => {
    let complete: (
      value: Awaited<ReturnType<typeof openInvoice>>
    ) => void = () => {}
    vi.mocked(openInvoice).mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          complete = resolve
        })
    )
    const { container } = render(<Client lang="en" messages={m} />)
    const picker = container.querySelector('input[type="file"]')!
    fireEvent.change(picker, {
      target: { files: [new File([""], "first.xml")] },
    })
    expect(screen.getByRole("status").textContent).toBe(m.reading)
    fireEvent.change(picker, {
      target: { files: [new File(["text"], "second.txt")] },
    })
    expect((await screen.findByRole("alert")).textContent).toBe(m.unsupported)
    await act(async () => complete({ error: "invalid" }))
    expect(screen.getByRole("alert").textContent).toBe(m.unsupported)
  })
})

describe("invoice display formatting", () => {
  it("uses localized dates and precision without recalculating invoice amounts", () => {
    const de = invoiceFormatters("de", "EUR")
    expect(de.amount("9007199254740993.123456")).toBe(
      "9.007.199.254.740.993,123456\u00a0€"
    )
    expect(de.amount("")).toBe("")
    expect(de.amount("1.0123456789012345678901")).toBe(
      "1.0123456789012345678901 EUR"
    )
    expect(de.rate("19.22")).toBe("19,22\u00a0%")
    expect(de.rate("")).toBe("")
    expect(de.date("20260927")).toBe("27.09.2026")
    expect(de.date("2026-02-30")).toBe("2026-02-30")
    expect(de.date("")).toBe("")
    expect(de.quantity("1.5", "HUR")).toBe("1,5 HUR")
    expect(de.quantity("", "")).toBe("")
    expect(invoiceFormatters("en", "").amount("1.30")).toBe("1.3")
    expect(invoiceFormatters("en", "custom").amount("1.30")).toBe("1.3 custom")
  })
})
