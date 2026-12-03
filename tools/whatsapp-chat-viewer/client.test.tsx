import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

function viewer() {
  const view = render(<Client lang="en-US" messages={messages} />)
  const fileInput =
    view.container.querySelector<HTMLInputElement>('input[type="file"]')!
  const search = () => screen.getByRole("searchbox", { name: messages.keyword })
  const open = (text: string, name = "export.txt") => {
    fireEvent.change(fileInput, { target: { files: [new File([text], name)] } })
  }
  return { ...view, fileInput, search, open }
}

describe("WhatsApp chat viewer", () => {
  it("uses the open button and sample, combines filters, and resets focus", () => {
    const { fileInput, search } = viewer()
    const choose = vi.spyOn(fileInput, "click")
    fireEvent.click(screen.getByRole("button", { name: messages.open }))
    expect(choose).toHaveBeenCalledOnce()
    fireEvent.click(screen.getByRole("button", { name: messages.sample }))
    expect(screen.getByRole("heading", { name: messages.sampleTitle })).toBe(
      document.activeElement
    )
    expect(screen.getByRole("status").textContent).toBe("7 of 7 messages")
    fireEvent.change(search(), { target: { value: "OAK" } })
    expect(screen.getByRole("status").textContent).toBe("2 of 7 messages")
    expect(document.querySelectorAll("mark")).toHaveLength(2)
    fireEvent.change(screen.getByLabelText(messages.sender), {
      target: { value: "Sam" },
    })
    expect(screen.getByText(messages.empty)).toBeTruthy()
    expect(
      screen.getByRole<HTMLButtonElement>("button", { name: messages.print })
        .disabled
    ).toBe(true)
    fireEvent.click(screen.getByRole("button", { name: messages.reset }))
    expect(screen.getByRole("status").textContent).toBe("7 of 7 messages")
    expect(document.activeElement).toBe(search())
  })

  it("changes ambiguous export dates, uses inclusive filters and handles reversed dates", async () => {
    const { open } = viewer()
    open("[04/05/26, 18:12:30] Sam: Hello\n[10/10/26, 07:00] Alex: Weekend")
    await screen.findByRole("heading", { name: "export.txt" })
    const from = screen.getByLabelText(messages.from)
    const to = screen.getByLabelText(messages.to)
    fireEvent.change(screen.getByLabelText(messages.dateOrder), {
      target: { value: "dayFirst" },
    })
    fireEvent.change(from, { target: { value: "2026-05-04" } })
    fireEvent.change(to, { target: { value: "2026-05-04" } })
    expect(screen.getByRole("status").textContent).toBe("1 of 2 messages")
    expect(screen.queryByText("Weekend")).toBeNull()
    fireEvent.change(to, { target: { value: "2026-05-03" } })
    expect(screen.getByText(messages.invalidRange)).toBeTruthy()
    expect(screen.getByRole("status").textContent).toBe("0 of 2 messages")
  })

  it("retries after invalid input while keeping the previous chat", async () => {
    const { open } = viewer()
    open("2026-06-01, 15:20 - Sam: keep this message")
    await screen.findByText("keep this message")
    open("no chat", "oops.txt")
    expect((await screen.findByRole("alert")).textContent).toBe(
      messages.unrecognized
    )
    expect(screen.getByText("keep this message")).toBeTruthy()
    open("garbage", "corrupted.zip")
    await screen.findByText(messages.readError)
    open("2026-06-01, 15:20 - Alex: replacement")
    await screen.findByText("replacement")
    expect(screen.queryByRole("alert")).toBeNull()
    expect(screen.queryByText("keep this message")).toBeNull()
  })

  it("paginates the display and prints all matches, including later pages", async () => {
    const { open, search } = viewer()
    const print = vi.fn()
    vi.stubGlobal("print", print)
    const lines = Array.from(
      { length: 102 },
      (_, index) => `2026/06/01, 15:20 - Alex: [Plan] message ${index + 1}`
    )
    open([...lines, "2026/06/02, 15:20 - Sam: Other message"].join("\n"))
    await screen.findByText("103 of 103 messages")
    fireEvent.change(search(), { target: { value: "[PLAN]" } })
    expect(screen.getByText("102 of 103 messages")).toBeTruthy()
    fireEvent.click(screen.getAllByRole("button", { name: messages.next })[0]!)
    expect(screen.getAllByText("101–102 of 102")).toHaveLength(2)
    expect(
      screen.getAllByRole<HTMLButtonElement>("button", {
        name: messages.next,
      })[0]!.disabled
    ).toBe(true)
    fireEvent.click(
      screen.getAllByRole("button", { name: messages.previous })[0]!
    )
    expect(screen.getAllByText("1–100 of 102")).toHaveLength(2)
    fireEvent.click(screen.getByRole("button", { name: messages.print }))
    expect(print).toHaveBeenCalledOnce()
    const printDocument = within(
      document.querySelector<HTMLElement>(".whatsapp-chat-print")!
    )
    expect(printDocument.getByText("[Plan] message 102")).toBeTruthy()
    expect(printDocument.queryByText("Other message")).toBeNull()
    fireEvent(window, new Event("afterprint"))
    await waitFor(() =>
      expect(document.querySelector(".whatsapp-chat-print")).toBeNull()
    )
  })

  it("accepts dropped files and ignores a drop without a file", async () => {
    viewer()
    const region = screen.getByRole("region", { name: messages.open })
    fireEvent.dragOver(region, { dataTransfer: { types: ["text/plain"] } })
    fireEvent.dragOver(region, { dataTransfer: { types: ["Files"] } })
    fireEvent.dragLeave(region, { relatedTarget: document.body })
    fireEvent.drop(region, { dataTransfer: { files: [] } })
    fireEvent.drop(region, {
      dataTransfer: {
        files: [
          new File(["2026/06/01, 15:20 - Alex: Dragged chat"], "drop.txt"),
        ],
      },
    })
    await screen.findByText("Dragged chat")
  })
})
