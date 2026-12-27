import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { readReport, type Result } from "./core/report"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const file = (text: string) => new File([text], "lcov.info")
const parse = (text: string) => readReport(file(text))
const files = (n: number) =>
  Array.from(
    { length: n },
    (_, i) => "SF:file" + i + "\nDA:1,0\nend_of_record\n"
  ).join("")
test("merges repeated lines by exact path, compacts only adjacent misses and checks revisions", async () => {
  const first =
    "# test\r\n  \r\nTN:one\r\nSF:C:\\a.ts\r\nVER:1\r\nDA:10,0,abc\r\nDA:6,0\r\nDA:5,0\r\nDA:2,1\r\nLF:4\r\nend_of_record\r\n"
  const second =
    "KF:C:\\a.ts\nVER:1\nDA:10,1,abc\nDA:2,0\nDA:12,0\nMCDC:10,2,f,0,0,enable\nMCF:2\nMCH:1\nend_of_record"
  expect(await parse(first + second + "\nSF:unused\nend_of_record")).toEqual({
    covered: 2,
    total: 5,
    files: [{ path: "C:\\a.ts", total: 5, covered: 2, missed: "5-6, 12" }],
  })
  for (const changed of ["abc", "VER:1"])
    expect(await parse(first + second.replace(changed, changed + "2"))).toEqual(
      { error: "conflict" }
    )
})
test("rejects bad records, missing line data and oversized input", async () => {
  for (const bad of [
    "x",
    "SF: ",
    "SF:x\nDA:1,0",
    "SF:x\nSF:y\nend_of_record",
    "SF:x\nDA:1,-1\nend_of_record",
    "SF:x\nDA:0,1\nend_of_record",
    "SF:x\nDA:9999999999999999,1\nend_of_record",
  ]) {
    expect(await parse(bad)).toEqual({ error: "invalid" })
  }
  expect(await parse("SF:x\nLF:5\nLH:1\nend_of_record")).toEqual({
    error: "empty",
  })
  expect(await readReport({ size: 21e6 } as File)).toEqual({ error: "large" })
  expect(await parse(files(50001))).toEqual({ error: "large" })
})
test("filters, copies, pages, replaces and clears reports", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(f: File) {
        this.onmessage(
          new MessageEvent("message", { data: await readReport(f) })
        )
      }
      terminate() {}
    }
  )
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText("66.67%")
  fireEvent.click(screen.getByText(m.gaps))
  expect(screen.queryByText("src/format.ts")).toBeNull()
  expect(screen.getByText("8 / 12")).toBeTruthy()
  fireEvent.click(
    screen.getByRole("button", { name: m.copy + " · src/cart.ts" })
  )
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith("5-6, 9")
  const search = (value: string) =>
    fireEvent.change(screen.getByRole("searchbox"), { target: { value } })
  search("zzz")
  expect(screen.getByText(m.none)).toBeTruthy()
  search("CART")
  expect(screen.getByText("src/cart.ts")).toBeTruthy()
  const load = (text: string) =>
    fireEvent.change(container.querySelector('input[type="file"]')!, {
      target: { files: [file(text)] },
    })
  const many = (hit: number) =>
    Array.from(
      { length: 20001 },
      (_, i) => "DA:" + (i * 2 + 1) + "," + (i === 0 ? 1 - hit : hit) + "\n"
    ).join("")
  load("SF:a\n" + many(0) + "end_of_record\nSF:b\n" + many(1) + "end_of_record")
  await screen.findByText(/>0%/)
  expect(screen.getByText(/<100%/)).toBeTruthy()
  expect(
    screen.getByRole<HTMLTextAreaElement>("textbox", {
      name: m.missed + " · a",
    }).value
  ).toMatch(/40001$/)
  load(files(51))
  await screen.findByText("file0")
  const list = screen.getByRole("list")
  list.scrollIntoView = vi.fn()
  fireEvent.click(screen.getByText(m.next))
  expect(document.activeElement).toBe(list)
  expect(list.scrollIntoView).toHaveBeenCalled()
  expect(screen.getByText("file25")).toBeTruthy()
  fireEvent.click(screen.getByText(m.previous))
  expect(screen.getByText("file0")).toBeTruthy()
  load("<bad/>")
  await screen.findByText(m.invalid)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.chooseFile)).toBeTruthy()
})
test("handles worker startup errors", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.error)).toBeTruthy()
})
