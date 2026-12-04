import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import en from "./messages/en.json"
import { hex, modbusCrc } from "./core/frame"

afterEach(cleanup)

function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}

function paste(text: string) {
  fireEvent.change(screen.getByLabelText(en.input), { target: { value: text } })
}

function resultCount(label: string) {
  return screen.getByText(label).nextElementSibling?.textContent
}

const read = "01 03 00 00 00 02 C4 0B"

it("decodes the example with address, registers, exceptions, and CRC mismatch", () => {
  const { container } = render(<Client messages={en} lang="en" />)
  expect(
    (screen.getByRole("button", { name: en.decode }) as HTMLButtonElement)
      .disabled
  ).toBe(true)
  click(en.example)
  expect(container.querySelectorAll("details")).toHaveLength(4)
  expect(container.querySelector("details")?.open).toBe(true)
  expect(screen.getByText("100 · 200")).toBeTruthy()
  expect(screen.getByText(en.exceptions["2"])).toBeTruthy()
  expect(screen.getAllByText(en.crcValid)).toHaveLength(3)
  expect(screen.getByText(en.crcInvalid)).toBeTruthy()
  expect(screen.getByText(en.crcExpected)).toBeTruthy()
  expect(resultCount(en.crcErrors)).toBe("1")
  expect(resultCount(en.otherErrors)).toBe("1")

  click(en.problems)
  expect(container.querySelectorAll("details")).toHaveLength(2)
  expect(screen.getByText(en.crcInvalid)).toBeTruthy()
  expect(screen.getByText(en.exceptions["2"])).toBeTruthy()
  click(en.all)
  expect(container.querySelectorAll("details")).toHaveLength(4)
})

it("hides stale results after edits and reports an empty problem filter", () => {
  render(<Client messages={en} lang="en" />)
  click(en.example)
  paste(read)
  expect(screen.queryByRole("heading", { name: en.results })).toBeNull()
  click(en.decode)
  click(en.problems)
  expect(screen.getByText(en.noProblems)).toBeTruthy()
})

it("opens local text files and retains the previous result on read failure", async () => {
  const { container } = render(<Client messages={en} lang="en" />)
  const input = container.querySelector('input[type="file"]')!
  fireEvent.change(input, {
    target: { files: [new File([read], "modbus.log")] },
  })
  expect(await screen.findByRole("heading", { name: en.results })).toBeTruthy()
  const prompt = vi.spyOn(input as HTMLInputElement, "click")
  click(en.open)
  expect(prompt).toHaveBeenCalled()
  const broken = new File([], "bad.log")
  vi.spyOn(broken, "text").mockRejectedValueOnce(new Error("read failed"))
  fireEvent.change(input, { target: { files: [broken] } })
  expect(await screen.findByText(en.readError)).toBeTruthy()
  expect(screen.getByText(en.crcValid)).toBeTruthy()
})

it("keeps newer pasted text when an earlier file read completes", async () => {
  const { container } = render(<Client messages={en} lang="en" />)
  const file = new File([], "old.log")
  let finish!: (text: string) => void
  vi.spyOn(file, "text").mockReturnValue(
    new Promise((resolve) => {
      finish = resolve
    })
  )
  fireEvent.change(container.querySelector('input[type="file"]')!, {
    target: { files: [file] },
  })
  expect(screen.getByText(en.reading)).toBeTruthy()
  paste(read)
  click(en.decode)
  finish("00 00 00 00")
  await waitFor(() => expect(screen.getByText(en.crcValid)).toBeTruthy())
  expect((screen.getByLabelText(en.input) as HTMLTextAreaElement).value).toBe(
    read
  )
})

function row(bytes: number[]) {
  const crc = modbusCrc(Uint8Array.from(bytes))
  return [...bytes, crc & 255, crc >> 8]
    .map((byte) => hex(byte).slice(2))
    .join(" ")
}

it("keeps acknowledgement informational and exposes protocol warnings with decoded fields", () => {
  const { container } = render(<Client messages={en} lang="en" />)
  paste([row([1, 0x83, 5]), row([248, 3, 0, 0, 0, 2])].join("\n"))
  click(en.decode)
  expect(screen.getAllByText(en.exceptions["5"])).toHaveLength(2)
  expect(screen.getByText(en.reservedAddress)).toBeTruthy()
  expect(resultCount(en.crcErrors)).toBe("0")
  expect(resultCount(en.otherErrors)).toBe("1")

  click(en.problems)
  expect(container.querySelectorAll("details")).toHaveLength(1)
  expect(screen.queryByText(en.exceptions["5"])).toBeNull()
  expect(screen.getByText(en.reservedAddress)).toBeTruthy()
  expect(screen.getByText(en.start)).toBeTruthy()
})

it("shows raw and malformed payloads, ambiguity, and incremental results", () => {
  const { container } = render(<Client messages={en} lang="en" />)
  paste(
    [
      "not a hex line",
      row([3, 0x2b, 0x0e, 1, 0]),
      row([1, 3, 1, 1]),
      row([1, 1, 3, 0, 0, 1]),
      row([1, 0x83, 255]),
      ...Array(20).fill(read),
    ].join("\n")
  )
  click(en.decode)
  expect(screen.getByText(en.invalidHex)).toBeTruthy()
  expect(screen.getByText(en.invalidPayload)).toBeTruthy()
  expect(screen.getByText(en.payload)).toBeTruthy()
  expect(screen.getByText(en.both)).toBeTruthy()
  expect(screen.getByText(en.paddedBits)).toBeTruthy()
  expect(container.querySelectorAll("details")).toHaveLength(20)
  click(en.showMore)
  expect(container.querySelectorAll("details")).toHaveLength(25)
})
