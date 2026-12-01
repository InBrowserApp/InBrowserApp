import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

const target = () =>
  screen.getByLabelText<HTMLTextAreaElement>(messages.addresses)
const printButton = () =>
  screen.getByRole<HTMLButtonElement>("button", { name: messages.print })
const fileInput = () =>
  document.querySelector<HTMLInputElement>("input[type=file]")!
const csv = (value: string) =>
  new File([value], "addresses.csv", { type: "text/csv" })

function edit(control: HTMLElement, value: string) {
  fireEvent.change(control, { target: { value } })
}

test("previews partial sheets, keeps address text, and prints only after the job is valid", async () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  render(<Client lang="en" messages={messages} />)
  expect(printButton().disabled).toBe(true)
  expect(screen.getByText(messages.empty)).toBeTruthy()

  edit(
    target(),
    Array.from({ length: 16 }, (_, i) => "Address " + (i + 1)).join("\n\n")
  )
  edit(screen.getByLabelText(messages.start), "14")
  await waitFor(() => expect(printButton().disabled).toBe(false))
  expect(screen.getByText("Sheet 1 of 3")).toBeTruthy()
  const next = screen.getByRole("button", { name: messages.next })
  fireEvent.click(next)
  fireEvent.click(next)
  expect(screen.getByText("Sheet 3 of 3")).toBeTruthy()
  expect(next.getAttribute("aria-disabled")).toBe("true")
  fireEvent.click(screen.getByRole("button", { name: messages.previous }))
  expect(screen.getByText("Sheet 2 of 3")).toBeTruthy()
  expect(document.querySelectorAll(".mailing-sheet-print")).toHaveLength(3)
  fireEvent.click(printButton())
  expect(print).toHaveBeenCalledOnce()

  fireEvent.click(screen.getByRole("radio", { name: messages.letter }))
  expect(screen.getByLabelText(messages.start)).toHaveProperty("value", "1")
  expect(target().value).toContain("Address 16")
  edit(screen.getByLabelText(messages.start), "31")
  expect(printButton().disabled).toBe(true)
  expect(
    screen.getByText(messages.startError.replace("{max}", "30"))
  ).toBeTruthy()
})

test("imports UTF-8 CSV, skips its header, and preserves text on invalid import", async () => {
  render(<Client lang="en" messages={messages} />)
  edit(target(), "Draft address")
  const choose = vi.spyOn(fileInput(), "click")
  fireEvent.click(screen.getByRole("button", { name: messages.importCsv }))
  expect(choose).toHaveBeenCalledOnce()
  fireEvent.change(fileInput(), {
    target: {
      files: [csv('Name,Address\nAlex,"10 Main St, Apt 2"\n青木,住所')],
    },
  })
  await waitFor(() =>
    expect(target().value).toBe("Alex\n10 Main St, Apt 2\n\n青木\n住所")
  )
  fireEvent.change(fileInput(), { target: { files: [csv("Name,Address")] } })
  await waitFor(() =>
    expect(screen.getByRole("alert").textContent).toBe(messages.csvError)
  )
  expect(target().value).toContain("青木")
})

test("does not replace edits made while a CSV file is reading", async () => {
  render(<Client lang="en" messages={messages} />)
  const pending = csv("Address\nFrom file")
  let complete!: (value: ArrayBuffer) => void
  vi.spyOn(pending, "arrayBuffer").mockImplementation(
    () =>
      new Promise((resolve) => {
        complete = resolve
      })
  )
  fireEvent.change(fileInput(), { target: { files: [pending] } })
  edit(target(), "Newer edit")
  await act(async () =>
    complete(new TextEncoder().encode("Address\nFrom file").buffer)
  )
  expect(target().value).toBe("Newer edit")
})

test("flags clipped addresses and keeps the print action disabled", async () => {
  const scrollHeight = vi.spyOn(HTMLElement.prototype, "scrollHeight", "get")
  scrollHeight.mockImplementation(function (this: HTMLElement) {
    return this.hasAttribute("data-address-index") &&
      this.textContent?.includes("Tall")
      ? 200
      : 0
  })
  render(<Client lang="en" messages={messages} />)
  edit(target(), "Tall address")
  await waitFor(() =>
    expect(
      screen.getByText(messages.tooLong.replace("{number}", "1"))
    ).toBeTruthy()
  )
  expect(printButton().disabled).toBe(true)
  edit(screen.getByLabelText(messages.textSize), "8")
  edit(target(), "Fits")
  await waitFor(() => expect(printButton().disabled).toBe(false))
})
