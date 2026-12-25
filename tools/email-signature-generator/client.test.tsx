import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { empty, signature } from "./signature"
import Generator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("omits unused lines and keeps extensions as text", () => {
  expect(signature({ ...empty, name: "Sam" }).text).toBe("Sam")
  const result = signature({
    ...empty,
    name: "Sam",
    company: "A & B",
    phone: "202 555 0123 ext 8",
  })
  expect(result.text).toBe("Sam\nA & B\n202 555 0123 ext 8")
  expect(result.contacts[0]?.href).toBeUndefined()
})
test("links contact details without turning address characters into headers", () => {
  const result = signature({
    ...empty,
    email: "a?b+news@example.com",
    phone: "+1 (202) 555-0123",
    web: "example.com/予約",
  })
  expect(result.contacts.map((item) => item.href)).toEqual([
    "mailto:a%3Fb%2Bnews@example.com",
    "tel:+12025550123",
    "https://example.com/%E4%BA%88%E7%B4%84",
  ])
  expect(
    signature({ ...empty, web: "http://example.org" }).contacts[0]?.href
  ).toBe("http://example.org/")
})
test("rejects credentials, non-web links and malformed addresses", () => {
  for (const web of [
    "https://user:pass@example.com",
    "javascript:alert(1)",
    "data:text/html,test",
    "ftp://example.com",
    "bad url",
    "/example.com",
    "http://localhost",
    "https://..",
    "12345",
    "example.com,",
    "https://-example.org",
    "127.1",
  ])
    expect(signature({ ...empty, web }).errors.web).toBe(true)
  expect(
    signature({ ...empty, email: "one@example.com,two@example.com" }).errors
      .email
  ).toBe(true)
})

test("clears the sample and flags invalid links after editing", () => {
  vi.stubGlobal("navigator", { clipboard: { writeText: vi.fn() } })
  vi.stubGlobal("ClipboardItem", undefined)
  render(<Generator messages={m} />)
  const copy = screen.getByText(m.copyText).closest("button")!
  expect(copy.disabled).toBe(true)
  fireEvent.click(screen.getByText(m.example))
  expect(copy.disabled).toBe(false)
  expect(screen.getByText(m.fallback)).toBeTruthy()
  const email = screen.getByLabelText(m.email)
  fireEvent.focus(email)
  fireEvent.change(email, { target: { value: "sam@" } })
  expect(screen.queryByText(m.emailError)).toBeNull()
  fireEvent.blur(email)
  expect(screen.getByRole("alert").textContent).toBe(m.emailError)
  expect(screen.getByText(m.html).closest("button")!.disabled).toBe(true)
  fireEvent.click(screen.getByText(m.clear))
  expect(email).toHaveProperty("value", "")
  expect(screen.getByText(m.missing)).toBeTruthy()
})

test("copies the current escaped signature in rich, plain and source formats", async () => {
  const write = vi.fn(),
    writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { write, writeText } })
  vi.stubGlobal(
    "ClipboardItem",
    class {
      constructor(public data: Record<string, Blob>) {}
    }
  )
  render(<Generator messages={m} />)
  fireEvent.change(screen.getByLabelText(m.name), {
    target: { value: " A & <em>Sam</em> " },
  })
  fireEvent.change(screen.getByLabelText(m.role), {
    target: { value: "Designer" },
  })
  fireEvent.click(screen.getByLabelText(m.green))
  fireEvent.click(screen.getByText(m.copy))
  const item = write.mock.calls[0]![0][0].data
  expect(await item["text/plain"].text()).toBe("A & <em>Sam</em>\nDesigner")
  const html = await item["text/html"].text()
  expect(html).toContain("A &amp; &lt;em&gt;Sam&lt;/em&gt;")
  expect(html).not.toContain("example.com")
  expect(html).toMatch(/#08675e|rgb\(8, 103, 94\)/i)
  fireEvent.click(screen.getByText(m.html))
  expect(writeText).toHaveBeenCalledWith(html)
})

test("keeps ambiguous phone numbers as text and preserves international website domains", () => {
  const result = signature({
    ...empty,
    phone: "+44 (0)20 7946 0958",
    web: "bücher.example",
  })
  expect(result.contacts[0]?.href).toBeUndefined()
  expect(result.contacts[1]?.href).toBe("https://xn--bcher-kva.example/")
  expect(
    signature({ ...empty, web: "https://192.0.2.1:8000" }).contacts[0]?.href
  ).toBe("https://192.0.2.1:8000/")
})

test("leaves the preview available for manual selection without a clipboard", () => {
  vi.stubGlobal("navigator", {})
  render(<Generator messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.copyText).closest("button")!.disabled).toBe(true)
  expect(screen.getByText(m.html).closest("button")!.disabled).toBe(true)
  expect(screen.getByText(m.fallback)).toBeTruthy()
  const web = screen.getByLabelText(m.web)
  fireEvent.focus(web)
  fireEvent.change(web, { target: { value: "12345" } })
  fireEvent.blur(web)
  expect(screen.getByRole("alert").textContent).toBe(m.webError)
})
