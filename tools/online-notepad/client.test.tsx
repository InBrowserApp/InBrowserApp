// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Notepad from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
const key = "tools:online-notepad:note"
const note = "Café ☕\n  สวัสดี\n"
function setup() {
  render(<Notepad messages={m} />)
  return screen.getByRole("textbox", { name: m.note }) as HTMLTextAreaElement
}
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
function type(value: string) {
  fireEvent.change(screen.getByRole("textbox"), { target: { value } })
}
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
  localStorage.clear()
})
test("restores a draft on mount, clears storage and allows immediate undo", () => {
  localStorage.setItem(key, note)
  const editor = setup()
  expect(editor.value).toBe(note)
  expect(screen.getByRole("status").textContent).toBe(m.saved)
  click(m.clear)
  expect(localStorage.getItem(key)).toBeNull()
  expect(document.activeElement).toBe(editor)
  expect(screen.getByRole("button", { name: m.download })).toHaveProperty(
    "disabled",
    true
  )
  click(m.undo)
  expect(localStorage.getItem(key)).toBe(note)
  click(m.clear)
  type("replacement")
  expect(screen.queryByText(m.undo)).toBeNull()
  expect(localStorage.getItem(key)).toBe("replacement")
})
test("reports unavailable storage and recovers on a later edit", () => {
  vi.spyOn(Storage.prototype, "getItem").mockImplementationOnce(() => {
    throw Error()
  })
  const editor = setup()
  expect(screen.getByRole("alert").textContent).toBe(m.storage)
  type(note)
  expect(editor.value).toBe(note)
  expect(localStorage.getItem(key)).toBe(note)
  expect(screen.queryByRole("alert")).toBeNull()
})
test("exports current text when a failed write leaves an older draft", async () => {
  localStorage.setItem(key, "earlier")
  setup()
  vi.spyOn(Storage.prototype, "setItem").mockImplementationOnce(() => {
    throw Error()
  })
  type(note)
  expect(screen.getByRole("alert").textContent).toBe(m.storage)
  expect(localStorage.getItem(key)).toBe("earlier")
  click(m.download)
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("note.txt")
  expect(await blob.text()).toBe(note)
  type("short")
  expect(localStorage.getItem(key)).toBe("short")
})
test("checks for intervening writes before the storage event arrives", () => {
  const editor = setup()
  localStorage.setItem(key, "newer")
  type(note)
  expect(screen.getByRole("alert").textContent).toBe(m.conflict)
  expect(editor.value).toBe(note)
  expect(localStorage.getItem(key)).toBe("newer")
})
test("ignores unrelated updates and pauses when another tab clears storage", () => {
  localStorage.setItem(key, note)
  setup()
  function changed(k: string | null, newValue: string | null) {
    act(() => {
      window.dispatchEvent(new StorageEvent("storage", { key: k, newValue }))
    })
  }
  changed("other", "x")
  changed(key, "obsolete")
  type("winner")
  expect(localStorage.getItem(key)).toBe("winner")
  expect(screen.queryByRole("alert")).toBeNull()
  localStorage.clear()
  changed(null, null)
  expect(screen.getByRole("alert").textContent).toBe(m.conflict)
  type("keep local")
  expect(localStorage.getItem(key)).toBeNull()
})
test("handles unavailable storage during a cross-tab check", () => {
  setup()
  vi.spyOn(Storage.prototype, "getItem").mockImplementationOnce(() => {
    throw Error()
  })
  act(() => {
    window.dispatchEvent(new StorageEvent("storage", { key }))
  })
  expect(screen.getByRole("alert").textContent).toBe(m.storage)
})
