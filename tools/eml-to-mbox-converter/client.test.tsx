import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { indexMbox } from "@workspace/email/mbox"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, test, vi } from "vitest"

import Client from "./client"
import { exampleEmails } from "./example"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

const button = (name: string) => screen.getByRole("button", { name })
const corrupt = () => new File(["plain text"], "bad.eml")

function open() {
  const { container } = render(<Client messages={messages} language="en" />)
  const picker = container.querySelector('input[type="file"]')!
  return (files: File[]) => fireEvent.change(picker, { target: { files } })
}

test("downloads a mailbox and reports files omitted from it", async () => {
  const choose = open()
  choose([...exampleEmails(), corrupt()])
  expect(screen.getByText("Files selected: 3")).toBeTruthy()
  button(messages.convert).focus()
  fireEvent.click(button(messages.convert))
  expect(await screen.findByText("Messages in the archive: 2")).toBeTruthy()
  expect(screen.getByText("bad.eml")).toBeTruthy()
  expect(document.activeElement).toBe(button(messages.download))
  fireEvent.click(button(messages.download))
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("email-archive.mbox")
  expect((await indexMbox(blob)).map(({ subject }) => subject)).toEqual([
    "Project handover",
    "Re: Project handover",
  ])
})

test("supports retry with a fresh selection after all inputs failed", async () => {
  const choose = open()
  choose([corrupt()])
  fireEvent.click(button(messages.convert))
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.noMessages
  )
  expect(screen.queryByRole("button", { name: messages.download })).toBeNull()
  choose(exampleEmails())
  expect(screen.queryByRole("alert")).toBeNull()
  fireEvent.click(button(messages.convert))
  expect(
    await screen.findByRole("button", { name: messages.download })
  ).toBeTruthy()
})

test("cancels a slow conversion without losing the selected batch", async () => {
  const choose = open()
  const [first, next] = exampleEmails()
  let finish!: (value: ArrayBuffer) => void
  const reading = new Promise<ArrayBuffer>((resolve) => {
    finish = resolve
  })
  vi.spyOn(first!, "arrayBuffer").mockReturnValueOnce(reading)
  choose([first!, next!])
  fireEvent.click(button(messages.convert))
  expect(screen.getByRole("status").textContent).toBe(messages.working)
  fireEvent.click(button(messages.cancel))
  expect(screen.getByText("Files selected: 2")).toBeTruthy()
  fireEvent.click(button(messages.convert))
  await screen.findByRole("button", { name: messages.download })
  await act(async () => finish(new ArrayBuffer(0)))
  expect(button(messages.download)).toBeTruthy()
})

test("offers a sample that converts without selecting local mail", async () => {
  open()
  fireEvent.click(button(messages.example))
  fireEvent.click(button(messages.convert))
  await waitFor(() => expect(button(messages.download)).toBeTruthy())
})
