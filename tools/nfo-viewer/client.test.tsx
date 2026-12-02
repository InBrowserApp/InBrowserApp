import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function select(file: File) {
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: { files: [file] },
  })
}

function deferred<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>((done) => {
    resolve = done
  })
  return { promise, resolve }
}

test("opens artwork by drag and drop, retains spacing and supports keyboard focus", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  const bytes = new Uint8Array([0xda, 0xc4, 0xbf, 0x0a, 0xb3, 0x20, 0xb3])
  const image = new File([bytes], "Readme.NFO")
  render(<Client messages={messages} />)

  fireEvent.drop(screen.getByRole("button", { name: messages.chooseFile }), {
    dataTransfer: { files: [image] },
  })
  expect(screen.getByRole("status").textContent).toBe(messages.working)
  const preview = await screen.findByRole("region", {
    name: messages.documentBody,
  })
  expect(preview.textContent).toBe("┌─┐\n│ │")
  expect(preview.getAttribute("dir")).toBe("ltr")
  preview.focus()
  expect(document.activeElement).toBe(preview)
  expect(screen.getByRole("option", { name: "Automatic (CP437)" })).toBeTruthy()

  fireEvent.click(screen.getByRole("button", { name: messages.copy }))
  expect(
    await screen.findByRole("button", { name: messages.copied })
  ).toBeTruthy()
  expect(write).toHaveBeenCalledWith(preview.textContent)
})

test("ignores clipboard feedback for a previous encoding and copies the newly decoded value", async () => {
  const earlier = deferred<void>()
  const write = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockReturnValueOnce(earlier.promise)
    .mockResolvedValueOnce()
  render(<Client messages={messages} />)
  select(new File([new Uint8Array([0x82])], "Readme.nfo"))
  const preview = await screen.findByRole("region", {
    name: messages.documentBody,
  })
  expect(preview.textContent).toBe("é")
  fireEvent.click(screen.getByRole("button", { name: messages.copy }))

  fireEvent.change(screen.getByRole("combobox", { name: messages.encoding }), {
    target: { value: "utf-8" },
  })
  expect(preview.textContent).toBe("�")
  expect(screen.getByRole("option", { name: messages.auto })).toBeTruthy()
  await act(async () => earlier.resolve(undefined))
  expect(screen.queryByRole("button", { name: messages.copied })).toBeNull()

  fireEvent.click(screen.getByRole("button", { name: messages.copy }))
  expect(
    await screen.findByRole("button", { name: messages.copied })
  ).toBeTruthy()
  expect(write.mock.calls).toEqual([["é"], ["�"]])
})

test("allows a copy to be retried after a clipboard failure", async () => {
  const write = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockRejectedValueOnce(new Error("Clipboard unavailable"))
    .mockResolvedValueOnce()
  render(<Client messages={messages} />)
  select(new File(["A note"], "Readme.nfo"))

  fireEvent.click(await screen.findByRole("button", { name: messages.copy }))
  fireEvent.click(
    await screen.findByRole("button", { name: messages.operationFailed })
  )
  expect(
    await screen.findByRole("button", { name: messages.copied })
  ).toBeTruthy()
  expect(write.mock.calls).toEqual([["A note"], ["A note"]])
})

test("retains a valid preview after an unsupported input and recovers from an unreadable file", async () => {
  render(<Client messages={messages} />)
  select(new File(["Text stays visible"], "Readme.nfo"))
  const preview = await screen.findByRole("region", {
    name: messages.documentBody,
  })
  select(new File(["Wrong extension"], "Picture.png"))
  expect(screen.getByRole("alert").textContent).toBe(messages.unsupportedFile)
  expect(preview.textContent).toBe("Text stays visible")

  const unreadable = new File(["contents"], "Unreadable.nfo")
  vi.spyOn(unreadable, "arrayBuffer").mockRejectedValue(
    new Error("Read failed")
  )
  select(unreadable)
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.invalidNfo
  )
  expect(
    screen.queryByRole("region", { name: messages.documentBody })
  ).toBeNull()
  select(new File([], "Empty.nfo"))
  expect(await screen.findByText(messages.empty)).toBeTruthy()
  expect(screen.getByRole("button", { name: messages.copy })).toHaveProperty(
    "disabled",
    true
  )
  expect(screen.queryByRole("alert")).toBeNull()
})

test("shows only the latest read and opens UTF-16 XML as plain text", async () => {
  const earlier = deferred<ArrayBuffer>()
  const slowFile = new File(["old"], "Slow.nfo")
  vi.spyOn(slowFile, "arrayBuffer").mockReturnValue(earlier.promise)
  const xml = "<report/>"
  const bytes = new Uint8Array([
    0xff,
    0xfe,
    ...Array.from(xml).flatMap((character) => [character.charCodeAt(0), 0]),
  ])
  render(<Client messages={messages} />)
  select(slowFile)
  expect(screen.getByRole("status").textContent).toBe(messages.working)
  select(new File([bytes], "Report.diz"))

  const preview = await screen.findByRole("region", {
    name: messages.documentBody,
  })
  expect(preview.textContent).toBe(xml)
  expect(preview.children).toHaveLength(0)
  expect(
    screen.getByRole("option", { name: "Automatic (UTF-16 LE)" })
  ).toBeTruthy()
  await act(async () => earlier.resolve(new TextEncoder().encode("Old").buffer))
  expect(preview.textContent).toBe(xml)
  expect(screen.queryByText("Slow.nfo")).toBeNull()
})
