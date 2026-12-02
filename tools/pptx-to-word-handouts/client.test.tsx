import { act } from "react"
import { createRoot, type Root } from "react-dom/client"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import { createHandout, type Result } from "./handout"
import messages from "./messages/en.json"

vi.mock("./handout", () => ({ createHandout: vi.fn() }))
const createDocument = vi.mocked(createHandout)

let root: Root
let container: HTMLElement

afterEach(() => {
  act(() => root.unmount())
  container.remove()
  createDocument.mockReset()
  vi.unstubAllGlobals()
})

function open() {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
  container = document.createElement("div")
  document.body.append(container)
  root = createRoot(container)
  act(() => root.render(<Client messages={messages} lang="en" />))
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  const notes = container.querySelector<HTMLInputElement>(
    'input[type="checkbox"]'
  )!
  const status = container.querySelector('[role="status"]')!
  const button = (label: string) =>
    Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent === label
    )!

  return {
    notes,
    status,
    button,
    select(file: File) {
      Object.defineProperty(input, "files", {
        value: [file],
        configurable: true,
      })
      act(() => input.dispatchEvent(new Event("change", { bubbles: true })))
    },
    async create() {
      const calls = createDocument.mock.calls.length + 1
      await act(async () => {
        button(messages.create).click()
        await vi.waitFor(() =>
          expect(createDocument).toHaveBeenCalledTimes(calls)
        )
      })
      return createDocument.mock.lastCall![0]
    },
  }
}

function deferDocument() {
  let finish!: (result: Result) => void
  createDocument.mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve
    })
  )
  return finish
}

it("leaves notes off by default and returns focus when preparation is canceled", async () => {
  const { button, notes, status, select, create } = open()
  expect(button(messages.create).disabled).toBe(true)
  expect(notes.checked).toBe(false)
  const file = new File(["deck"], "Slides.pptx")
  select(file)
  const finish = deferDocument()
  const request = await create()
  expect(request).toEqual(
    expect.objectContaining({ file, includeNotes: false })
  )
  act(() => request.progress({ kind: "rendering", done: 1, total: 2 }))
  expect(status.textContent).toContain("slide 1 of 2")
  expect(notes.disabled).toBe(true)

  const cancel = button(messages.cancel)
  cancel.focus()
  act(() => cancel.click())
  expect(request.signal.aborted).toBe(true)
  expect(document.activeElement).toBe(button(messages.create))
  expect(notes.disabled).toBe(false)
  await act(async () => finish({ kind: "ready", file: new Blob() }))
  expect(status.textContent).toBe("")
  expect(container.querySelector("a[download]")).toBeNull()
})

it("discards older progress and prepares a named handout with the selected notes option", async () => {
  const { button, notes, status, select, create } = open()
  const first = new File(["deck"], "Old.pptx")
  select(first)
  act(() => notes.click())
  const finishOld = deferDocument()
  const old = await create()
  expect(old.includeNotes).toBe(true)

  const current = new File(["deck"], "New.PPTX")
  select(current)
  expect(old.signal.aborted).toBe(true)
  const finishCurrent = deferDocument()
  button(messages.create).focus()
  const request = await create()
  expect(request).toEqual(
    expect.objectContaining({ file: current, includeNotes: true })
  )
  act(() => old.progress({ kind: "writing" }))
  await act(async () => finishOld({ kind: "failed" }))
  expect(status.textContent).toBe(messages.opening)
  expect(container.querySelector('[role="alert"]')).toBeNull()

  await act(async () => finishCurrent({ kind: "ready", file: new Blob() }))
  const download = container.querySelector<HTMLAnchorElement>("a[download]")!
  expect(download.download).toBe("New-handout.docx")
  expect(status.textContent).toBe(messages.download)
  expect(document.activeElement).toBe(download)
})
