import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import BridgeHandEditor from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)

function button(name: string) {
  return screen.getByRole("button", { name, exact: true })
}

function click(name: string) {
  fireEvent.click(button(name))
}

test("assigns with the keyboard, moves between hands, and undoes an edit", () => {
  render(<BridgeHandEditor messages={messages} />)
  const ace = button("A of Spades")
  ace.focus()
  fireEvent.keyDown(ace, { key: "ArrowRight" })
  expect(document.activeElement).toBe(button("K of Spades"))
  fireEvent.keyDown(button("K of Spades"), { key: "End" })
  expect(document.activeElement).toBe(button("2 of Spades"))
  fireEvent.keyDown(button("2 of Spades"), { key: "Home" })
  expect(document.activeElement).toBe(ace)
  fireEvent.click(ace)
  expect(within(button(messages.seats.N)).getByText("4 HCP")).toBeTruthy()
  click(messages.seats.E)
  click("A of Spades · North")
  expect(within(button(messages.seats.E)).getByText("4 HCP")).toBeTruthy()
  click(messages.undo)
  expect(within(button(messages.seats.N)).getByText("4 HCP")).toBeTruthy()
  click(messages.seats.N)
  click("A of Spades · North")
  expect(
    within(button(messages.seats.N)).getByText(messages.nothingAssigned)
  ).toBeTruthy()
})

test("uses dealer and vulnerability in export and prevents a fourteenth card", async () => {
  render(<BridgeHandEditor messages={messages} />)
  click(messages.example)
  expect(within(button(messages.seats.N)).getByText("16 HCP")).toBeTruthy()
  click("Q of Spades · South")
  expect(screen.getByRole("alert").textContent).toContain(messages.handFull)
  fireEvent.change(screen.getByLabelText(messages.dealer), {
    target: { value: "W" },
  })
  fireEvent.change(screen.getByLabelText(messages.vulnerability), {
    target: { value: "EW" },
  })
  const pbn = screen.getByLabelText<HTMLTextAreaElement>("PBN", { exact: true })
  expect(pbn.value).toContain('[Vulnerable "EW"]')
  expect(pbn.value).toContain('[Deal "W:732.753.Q932.875 ')
  click(messages.downloadPbn)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "bridge-deal.pbn")
  const file = vi.mocked(downloadBlob).mock.calls.at(-1)![0]
  expect(await file.text()).toContain('[Scoring ""]')
  click(messages.clear)
  expect(pbn.value).toContain('[Deal "N:- - - -"]')
})

test("keeps the applied deal on invalid input and can discard the text edit", () => {
  render(<BridgeHandEditor messages={messages} />)
  const pbn = screen.getByLabelText<HTMLTextAreaElement>("PBN", { exact: true })
  fireEvent.change(pbn, { target: { value: "N:A... A... - -" } })
  click(messages.loadPbn)
  expect(screen.getByRole("alert").textContent).toContain(messages.invalidPbn)
  expect(pbn.value).toBe("N:A... A... - -")
  expect((button(messages.downloadPbn) as HTMLButtonElement).disabled).toBe(
    true
  )
  click(messages.discardDraft)
  expect(pbn.value).toContain('[Deal "N:- - - -"]')
  fireEvent.change(pbn, { target: { value: "N:A... - - -" } })
  click(messages.loadPbn)
  expect(within(button(messages.seats.N)).getByText("4 HCP")).toBeTruthy()
})

test("opens a local PBN file and reports a read failure", async () => {
  const { container } = render(<BridgeHandEditor messages={messages} />)
  const picker = container.querySelector<HTMLInputElement>("input[type=file]")!
  const open = vi.spyOn(picker, "click").mockImplementation(() => {})
  click(messages.openPbn)
  expect(open).toHaveBeenCalledOnce()
  const file = new File(['[Deal "S:K... - - -"]'], "example.pbn")
  fireEvent.change(picker, { target: { files: [file] } })
  await waitFor(() =>
    expect(within(button(messages.seats.S)).getByText("3 HCP")).toBeTruthy()
  )
  vi.spyOn(file, "text").mockRejectedValueOnce(new Error("read failed"))
  fireEvent.change(picker, { target: { files: [file] } })
  await waitFor(() =>
    expect(screen.getByRole("alert").textContent).toContain(messages.fileError)
  )
})
