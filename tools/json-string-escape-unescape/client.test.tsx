import { renderToString } from "react-dom/server"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import JsonStringEscapeUnescape from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const field = (name: string) =>
  screen.getByRole<HTMLTextAreaElement>("textbox", { name })
const edit = (name: string, value: string) =>
  fireEvent.input(field(name), { target: { value } })

test("edits either field and copies the current value", async () => {
  const write = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue(undefined)
  render(<JsonStringEscapeUnescape messages={m} />)
  expect(button(m.copyPlain).disabled).toBe(true)
  expect(button(m.copyJson).disabled).toBe(true)
  fireEvent.click(button(m.example))
  expect(document.activeElement).toBe(field(m.plain))
  expect(field(m.plain).value).toBe(m.sample)
  expect(field(m.json).value).toBe(JSON.stringify(m.sample))
  edit(m.plain, 'a\n"b"')
  fireEvent.click(button(m.copyJson))
  await screen.findByText(m.copied)
  expect(write).toHaveBeenLastCalledWith(String.raw`"a\n\"b\""`)
  edit(m.json, "two\\nlines")
  expect(field(m.json).value).toBe("two\\nlines")
  expect(field(m.plain).value).toBe("two\nlines")
  expect(button(m.copyJson).disabled).toBe(false)
  fireEvent.click(button(m.copyPlain))
  await screen.findByText(m.copied)
  expect(write).toHaveBeenLastCalledWith("two\nlines")
  fireEvent.click(button(m.clear))
  expect(document.activeElement).toBe(field(m.json))
  expect(field(m.json).value).toBe("")
  expect(field(m.plain).value).toBe("")
  fireEvent.click(button(m.example))
  expect(field(m.plain).value).toBe(m.sample)
})

test("discards stale results on malformed input and distinguishes an empty string", () => {
  render(<JsonStringEscapeUnescape messages={m} />)
  edit(m.json, '"ok"')
  expect(field(m.plain).value).toBe("ok")
  edit(m.json, '"bad\\q"')
  expect(field(m.json).getAttribute("aria-invalid")).toBe("true")
  expect(field(m.json).value).toBe('"bad\\q"')
  expect(field(m.plain).value).toBe("")
  expect(button(m.copyPlain).disabled).toBe(true)
  expect(button(m.copyJson).disabled).toBe(true)
  expect(screen.getByRole("status").textContent).toBe(m.invalid)
  edit(m.json, '""')
  expect(screen.getByRole("status").textContent).toBe(m.empty)
  expect(button(m.copyJson).disabled).toBe(false)
  edit(m.plain, "<script>x</script>")
  expect(screen.getByRole("status").textContent).toBe("")
  expect(field(m.json).value).toBe('"<script>x</script>"')
  expect(document.querySelector("script")).toBeNull()
})

test.each(["plain", "json"])(
  "converts a paste into %s before hydration",
  (side) => {
    const tool = <JsonStringEscapeUnescape messages={m} />
    const container = document.body.appendChild(document.createElement("div"))
    container.innerHTML = renderToString(tool)
    const input = container.querySelector<HTMLTextAreaElement>(
      `textarea[name="${side}"]`
    )!
    input.value = side === "plain" ? m.sample : JSON.stringify(m.sample)
    render(tool, { container, hydrate: true })
    expect(field(m.plain).value).toBe(m.sample)
    expect(field(m.json).value).toBe(JSON.stringify(m.sample))
  }
)

test("keeps long strings complete and disables copying a broken Unicode pair", () => {
  render(<JsonStringEscapeUnescape messages={m} />)
  const text = "ab".repeat(20000)
  edit(m.plain, text)
  expect(field(m.json).value).toBe(JSON.stringify(text))
  expect(field(m.json).getAttribute("wrap")).toBe("off")
  edit(m.json, '"\\uD83D"')
  expect(screen.getByRole("status").textContent).toBe(m.unpaired)
  expect(button(m.copyPlain).disabled).toBe(true)
  edit(m.json, '"\\uD83D\\uDE80"')
  expect(field(m.plain).value).toBe("🚀")
  expect(button(m.copyPlain).disabled).toBe(false)
})

test("keeps the actual line endings when pasting and editing a Windows document", async () => {
  const write = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue(undefined)
  render(<JsonStringEscapeUnescape messages={m} />)
  const raw = '{\r\n  "id": 42\r\n}'
  fireEvent.paste(field(m.plain), { clipboardData: { getData: () => raw } })
  edit(m.plain, raw.replaceAll("\r\n", "\n"))
  expect(field(m.json).value).toBe(JSON.stringify(raw))
  edit(m.plain, field(m.plain).value + "!")
  expect(field(m.json).value).toBe(JSON.stringify(raw + "!"))
  fireEvent.click(button(m.copyPlain))
  await screen.findByText(m.copied)
  expect(write).toHaveBeenCalledWith(raw + "!")
})
