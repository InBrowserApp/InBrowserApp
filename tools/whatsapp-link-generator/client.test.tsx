import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { chatLink } from "./core/link"
import Generator from "./client"
import m from "./messages/en.json"
const encode = vi.hoisted(() => vi.fn())
vi.mock("qrcode", () => ({ default: { toDataURL: encode } }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  encode.mockReset()
})

test("recognizes international notation without removing significant zeros", () => {
  for (const phone of [
    "\u2066+44 7700 900123\u2069",
    "\u200e+44 7700 900123",
    "\u202a+44 7700 900123\u202c",
    "+44 (7700) 900-123",
    "0044 7700.900123",
    "＋４４ ７７００ ９００１２３",
    "+٤٤ ٧٧٠٠ ٩٠٠١٢٣",
    "+४४ ७७०० ९००१२३",
  ])
    expect(chatLink(phone, " ")?.link).toBe("https://wa.me/447700900123")
  expect(chatLink("+39 06 123 4567", "")?.link).toBe(
    "https://wa.me/39061234567"
  )
})
test("rejects ambiguous local numbers, rewritten digits and extensions", () => {
  for (const phone of [
    "",
    "4155550123",
    "+1",
    "+1 234",
    "\u202e+44 7700 900123\u202c",
    "+44 7700\u200e 900123",
    "+999123456789",
    "+44 (0)7700 900123",
    "+1 202 555 0123#5",
    "+1 2025550123 ext 5",
    "+1234567890123456",
  ])
    expect(chatLink(phone, "")).toBeNull()
})
test("encodes the draft once and keeps line breaks, emoji and delimiters", () => {
  const draft = " Price? A+B & #1 = 50%\n📅 北京 %20 "
  const url = new URL(chatLink("+1 202 555 0123", draft)!.link)
  expect(url.pathname).toBe("/12025550123")
  expect([...url.searchParams]).toEqual([["text", draft]])
  expect(chatLink("+12025550123", "\ud800")?.link).toContain("%EF%BF%BD")
})
test("opens only on demand and removes stale QR codes after an edit", async () => {
  const open = vi.spyOn(window, "open").mockReturnValue(null)
  encode.mockResolvedValue("data:image/png;base64,AA==")
  render(<Generator messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  const qr = await screen.findByRole("img", { name: m.qr })
  Object.defineProperty(qr, "naturalWidth", { value: 616 })
  fireEvent.load(qr)
  expect(qr).toHaveProperty("width", 154)
  expect(qr.getAttribute("src")).toBe("data:image/png;base64,AA==")
  expect(screen.getByRole("link").getAttribute("download")).toBe(
    "whatsapp-qr.png"
  )
  expect(open).not.toHaveBeenCalled()
  fireEvent.click(screen.getByText(m.open))
  expect(open).toHaveBeenCalledWith(
    "https://wa.me/12025550123?text=" + encodeURIComponent(m.sample),
    "_blank",
    "noopener,noreferrer"
  )
  const phone = screen.getByLabelText(m.phone)
  fireEvent.focus(phone)
  fireEvent.change(phone, { target: { value: "+12" } })
  expect(screen.queryByRole("img")).toBeNull()
  expect(screen.queryByRole("alert")).toBeNull()
  fireEvent.blur(phone)
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  fireEvent.click(screen.getByText(m.clear))
  expect(phone).toHaveProperty("value", "")
  expect(screen.getByLabelText(m.message)).toHaveProperty("value", "")
})
test("keeps the link usable when QR capacity is exceeded or rendering fails", async () => {
  encode.mockRejectedValue(new Error("canvas unavailable"))
  render(<Generator messages={m} />)
  fireEvent.change(screen.getByLabelText(m.message), {
    target: { value: "字".repeat(260) },
  })
  fireEvent.change(screen.getByLabelText(m.phone), {
    target: { value: "+12025550123" },
  })
  expect(screen.getByText(m.tooLong)).toBeTruthy()
  expect(screen.getByText(m.copy)).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.message), { target: { value: "" } })
  expect(await screen.findByText(m.qrError)).toBeTruthy()
  expect(screen.getByLabelText(m.link)).toHaveProperty(
    "value",
    "https://wa.me/12025550123"
  )
})
test("passes the complete URL at QR capacity and drops the image for one more byte", async () => {
  encode.mockResolvedValue("data:image/png;base64,AA==")
  render(<Generator messages={m} />)
  const prefix = "https://wa.me/12025550123?text="
  const message = "a".repeat(2331 - prefix.length)
  const field = screen.getByLabelText(m.message)
  fireEvent.change(field, { target: { value: message } })
  fireEvent.change(screen.getByLabelText(m.phone), {
    target: { value: "+12025550123" },
  })
  await screen.findByRole("img")
  const [segments, options] = encode.mock.calls[0]!
  expect(new TextDecoder().decode(segments[0].data)).toBe(prefix + message)
  expect(options).toMatchObject({
    scale: 8,
    margin: 4,
    errorCorrectionLevel: "M",
  })
  fireEvent.change(field, { target: { value: message + "b" } })
  expect(screen.queryByRole("img")).toBeNull()
  expect(screen.getByLabelText(m.link)).toHaveProperty(
    "value",
    prefix + message + "b"
  )
})
