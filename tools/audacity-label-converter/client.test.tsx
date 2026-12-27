import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, limit } from "./core/labels"
import Tool from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
test("preserves exact region, point and unnamed label times through both directions", () => {
  const source =
    "0.000000\t0.000000\tIntro\n65.250000\t80.500000\t  試し: 🎧 \n3599.999999\t3600.000001\t\n"
  const result = convert("\ufeff" + source.replaceAll("\n", "\r\n"), false)!
  expect(result.text).toBe(
    "00:00 Intro\n01:05.25–01:20.5   試し: 🎧 \n59:59.999999–1:00:00.000001\n"
  )
  expect(convert(result.text!, true)?.text).toBe(source)
  expect(convert("1,5\t2", false)?.text).toBe("00:01.5–00:02\n")
  expect(convert("７５：００\tHello\n٠١:٠٢-٠١:٠٩ End", false)?.text).toBe(
    "4500.000000\t4500.000000\tHello\n62.000000\t69.000000\tEnd\n"
  )
  expect(convert(" \n", false)).toBeNull()
})
test("floors chapter starts, flags title and ordering issues without sorting", () => {
  const source = "0\t0\tStart\n59.999999\t61\tTitle\n3600\t3600\tEnd"
  expect(convert(source, true)).toMatchObject({
    text: "00:00 Start\n00:59 Title\n1:00:00 End\n",
    check: false,
    count: 3,
  })
  expect(convert(source + "\n3600.9\t3601\tAgain", true)?.check).toBe(true)
  expect(convert("0\t0", true)?.check).toBe(true)
})
test("fails atomically on invalid or mixed rows and reports physical line numbers", () => {
  for (const row of [
    "1",
    "1\tbad",
    "1\t2\tA\tB",
    "1.9999999\t2",
    "\t1\t2",
    "999999999999\t999999999999",
    "01:10 Title",
  ])
    expect(convert("0\t0\n\n" + row, false)).toEqual({
      error: "invalid",
      record: 3,
    })
  for (const row of [
    "1:62",
    "1:00:00:00",
    "1:60:00",
    "1:00–X",
    "1:02–2:03–3:04",
    "1:00.9999999",
    "X:00",
    "1:00 Text\textra",
    "123456789:00:00",
    "2\t3\tA",
  ])
    expect(convert("00:00 Intro\n" + row, false)?.error).toBe("invalid")
  expect(convert("2\t1\tBack", false)?.error).toBe("reversed")
  expect(convert("0\t0\tFirst\n\\\t20\t200", false)?.error).toBe("spectral")
  for (const text of ["x".repeat(limit + 1), "水".repeat(limit)])
    expect(convert(text, false)?.error).toBe("large")
})
test("switches to compact chapters, clears and creates a label file from pasted times", () => {
  render(<Tool lang="en" messages={m} />)
  const input = screen.getByLabelText(m.input)
  const change = (value: string) =>
    fireEvent.change(input, { target: { value } })
  const save = () => fireEvent.click(screen.getByText(m.download))
  fireEvent.click(screen.getByText(m.example))
  save()
  expect(downloadBlob).toHaveBeenLastCalledWith(
    expect.any(Blob),
    "timestamps.txt"
  )
  fireEvent.click(screen.getByRole("checkbox"))
  save()
  expect(downloadBlob).toHaveBeenLastCalledWith(
    expect.any(Blob),
    "chapters.txt"
  )
  change("1\t1")
  expect(screen.getByText(m.check, { exact: false })).toBeTruthy()
  change("1\t0")
  expect(screen.getByRole("alert").textContent).toContain(m.reversed)
  fireEvent.click(screen.getByText(m.clear))
  change("1:05 Notes")
  save()
  expect(downloadBlob).toHaveBeenLastCalledWith(
    expect.any(Blob),
    "audacity-labels.txt"
  )
  change("1:05 Notes\n".repeat(800))
  expect(screen.getByText(m.preview)).toBeTruthy()
})
test("reads a replacement after invalid file selection", async () => {
  const { container } = render(<Tool lang="en" messages={m} />)
  const open = (bytes: Uint8Array) =>
    fireEvent.change(container.querySelector("input")!, {
      target: {
        files: [{ size: bytes.length, arrayBuffer: async () => bytes.buffer }],
      },
    })
  open(new Uint8Array(limit + 1))
  expect(screen.getByRole("alert").textContent).toBe(m.large)
  open(new Uint8Array([255]))
  await screen.findByText(m.fileError)
  open(new TextEncoder().encode("2\t2\tName"))
  await screen.findByText(m.count.replace("{n}", "1"))
})
test("bounds malformed timestamp tokens without limiting title length", () => {
  const marks = "\u0300".repeat(65000) + "\u0323".repeat(65000)
  expect(convert("00:00" + marks, false)?.error).toBe("invalid")
  const title = "Long interview ".repeat(1000)
  expect(convert("01:00 " + title, false)?.text).toBe(
    "60.000000\t60.000000\t" + title + "\n"
  )
})
