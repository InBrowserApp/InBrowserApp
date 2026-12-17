// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import List from "./client"
import m from "./messages/en.json"
import { parseTasks, checklist, tooLarge } from "./core/tasks"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
const key = "tools:online-to-do-list:tasks"
function setup() {
  render(<List lang="en" messages={m} />)
  return screen.getByLabelText(m.newTasks) as HTMLTextAreaElement
}
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
function type(value: string, name = m.newTasks) {
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
}
function event(key: string | null) {
  act(() => {
    window.dispatchEvent(new StorageEvent("storage", { key }))
  })
}
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
  localStorage.clear()
})

test("round trips checkbox prefixes and keeps duplicates, case and emoji", () => {
  const list = parseTasks("   A  \r\nA\n\n* [X] Buy ☕\r- [ ] - [x] literal")
  expect(checklist(list)).toBe(
    "- [ ] A\n- [ ] A\n- [x] Buy ☕\n- [ ] - [x] literal"
  )
  expect(parseTasks(checklist(list))).toEqual(list)
  expect(tooLarge(parseTasks("A\n".repeat(501)))).toBe(true)
  expect(tooLarge(parseTasks("a".repeat(100001)))).toBe(true)
})

test("adds, checks, removes, undoes and downloads the current list", async () => {
  const input = setup()
  type("One\n- [x] Two")
  for (const extra of [{ isComposing: true }, { shiftKey: true }])
    fireEvent.keyDown(input, { key: "Enter", ...extra })
  expect(localStorage.getItem(key)).toBeNull()
  fireEvent.keyDown(input, { key: "Enter" })
  expect(input.value).toBe("")
  expect(screen.getByRole("status").textContent).toBe("1 of 2 completed")
  fireEvent.click(screen.getByRole("checkbox", { name: "One" }))
  expect(localStorage.getItem(key)).toBe("- [x] One\n- [x] Two")
  click(m.clear)
  expect(localStorage.getItem(key)).toBeNull()
  click(m.undo)
  const remove = screen.getByRole("button", { name: "Delete task 2" })
  expect(fireEvent.keyDown(remove, { key: "Enter", repeat: true })).toBe(false)
  expect(fireEvent.keyDown(remove, { key: "Enter" })).toBe(true)
  click("Delete task 2")
  click("Edit task 1")
  type(" One ", "Edit task 1")
  click(m.save)
  expect(screen.getByText(m.undo)).toBeTruthy()
  click(m.download)
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("checklist.txt")
  const reader = new FileReader()
  const content = new Promise((resolve) => {
    reader.onload = () => resolve(reader.result)
  })
  reader.readAsText(blob)
  expect(await content).toBe("- [x] One")
  click(m.undo)
  type("Three")
  click(m.add)
  expect(screen.queryByText(m.undo)).toBeNull()
})

test("edits in place, cancels changes and returns focus", () => {
  localStorage.setItem(key, "- [ ] A\n- [x] B")
  setup()
  const name = "Edit task 1"
  click(name)
  const field = screen.getByRole("textbox", { name })
  expect(document.activeElement).toBe(field)
  for (const label of [m.download, m.copy])
    expect(screen.getByRole("button", { name: label })).toHaveProperty(
      "disabled",
      true
    )
  fireEvent.keyDown(field, { key: "Enter" })
  type("", name)
  fireEvent.submit(field.closest("form")!)
  expect(screen.getByRole("button", { name: m.save })).toHaveProperty(
    "disabled",
    true
  )
  type("a".repeat(100001), name)
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  fireEvent.keyDown(field, { key: "Escape" })
  expect(document.activeElement).toBe(screen.getByRole("button", { name }))
  click(name)
  click(m.cancel)
  click(name)
  type(" revised ", name)
  click(m.save)
  expect(localStorage.getItem(key)).toBe("- [ ] revised\n- [x] B")
  const input = screen.getByLabelText(m.newTasks)
  type("task\n".repeat(500))
  fireEvent.keyDown(input, { key: "Enter" })
  expect(screen.getByText(m.limit)).toBeTruthy()
})

test("keeps unsaved changes available and retries if storage recovers", () => {
  const get = vi.spyOn(Storage.prototype, "getItem")
  get.mockImplementationOnce(() => {
    throw Error()
  })
  setup()
  expect(screen.getByRole("alert").textContent).toBe(m.storage)
  vi.spyOn(Storage.prototype, "setItem").mockImplementationOnce(() => {
    throw Error()
  })
  type("local")
  click(m.add)
  expect(screen.getByText("local")).toBeTruthy()
  type("another")
  click(m.add)
  expect(screen.queryByRole("alert")).toBeNull()
  expect(localStorage.getItem(key)).toBe("- [ ] local\n- [ ] another")
  get.mockImplementationOnce(() => {
    throw Error()
  })
  event(key)
  expect(screen.getByRole("alert").textContent).toBe(m.storage)
})

test("detects a competing save before the storage event arrives", () => {
  setup()
  localStorage.setItem(key, "- [ ] external")
  event("unrelated")
  expect(screen.queryByRole("alert")).toBeNull()
  type("mine")
  click(m.add)
  expect(screen.getByRole("alert").textContent).toBe(m.conflict)
  type("second")
  click(m.add)
  expect(localStorage.getItem(key)).toBe("- [ ] external")
  expect(screen.getAllByRole("checkbox")).toHaveLength(2)
})

test("checks current storage on events including clear", () => {
  localStorage.setItem(key, "- [ ] saved")
  setup()
  event(key)
  expect(screen.queryByRole("alert")).toBeNull()
  localStorage.clear()
  event(null)
  vi.spyOn(Storage.prototype, "getItem").mockImplementationOnce(() => {
    throw Error()
  })
  event(key)
  expect(screen.getByRole("alert").textContent).toBe(m.conflict)
})
