import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, limit } from "./core/aiken"
import Tool from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
const header = "Question,A,B,C,Answer\n"
test("keeps quoted punctuation, blank records and consecutive choices distinct", () => {
  expect(
    convert(
      "\uFEFF" +
        header +
        '\n"Why, ""here""?", Yes,No,,b\n\n天気は？,晴れ,曇り,雨,C\n'
    )
  ).toEqual({
    count: 2,
    text: 'Why, "here"?\nA) Yes\nB) No\nANSWER: B\n\n天気は？\nA) 晴れ\nB) 曇り\nC) 雨\nANSWER: C\n',
  })
  for (const sep of [";", "\t"])
    expect(
      convert("question,a,b,answer\r\n1+1?,1,2,B".replaceAll(",", sep))?.count
    ).toBe(1)
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").join(",")
  expect(
    convert("Question," + letters + ",Answer\nLetter?," + letters + ",Z")?.text
  ).toContain("Z) Z\nANSWER: Z")
  expect(convert(header + "水,Water,Fire,,A")?.count).toBe(1)
  expect(convert(" \n")).toBeNull()
  expect(convert("sep=;\n\n")).toBeNull()
})
test("blocks malformed files and missing or reordered headers", () => {
  for (const source of ["x".repeat(limit + 1), "文".repeat(limit)])
    expect(convert(source)?.error).toBe("large")
  expect(convert(header + '"oops')?.error).toBe("invalid")
  for (const source of [
    "Question,A,Answer",
    "Question,B,A,Answer",
    "No,A,B,Answer",
    "Question,A,B,Correct",
    header.replace("B", "B,".repeat(26)),
  ])
    expect(convert(source)?.error).toBe("header")
  expect(convert(header)?.error).toBe("onlyHeader")
})
test("does not export a partial bank or reletter options after a gap", () => {
  for (const [error, rows] of Object.entries({
    width: ["Why?,1,2,A"],
    question: [
      "A) Why?,1,2,,A",
      "B. Why?,1,2,,A",
      "ANSWER: B,1,2,,A",
      "X,1,2,,B",
      "\u200b,1,2,,B",
    ],
    choices: [
      "Why?,New York,New  York,,A",
      "Why?,1,\u200b,,A",
      "Why?,1,,2,A",
      "Why?,1, 1,,A",
      "Why?,1,,,A",
      "Why?,,,,A",
    ],
    key: [
      "Why?,1,2,,C",
      "Why?,1,2,,D",
      "Why?,1,2,,AB",
      "Why?,1,2,,",
      "Why?,1,2,,1",
    ],
    line: ['"Two\nlines",1,2,,A', 'Why?,"1\nANSWER: A",2,,B'],
  }))
    for (const row of rows)
      expect(convert(header + "Ok?,1,2,,A\n\n" + row)).toEqual({
        error,
        record: 3,
      })
})
test("clears stale output when the key changes and recovers after a correction", () => {
  render(<Tool lang="en" messages={m} />)
  const input = screen.getByLabelText(m.input)
  const download = screen.getByText(m.download) as HTMLButtonElement
  expect(download.disabled).toBe(true)
  fireEvent.click(screen.getByText(m.example))
  fireEvent.click(download)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "quiz-aiken.txt")
  fireEvent.change(input, { target: { value: header + "Which?,A,B,,C" } })
  expect(screen.getByRole("alert").textContent).toContain(m.key)
  expect(download.disabled).toBe(true)
  fireEvent.change(input, { target: { value: header + "Which?,A,B,,B" } })
  expect(download.disabled).toBe(false)
  fireEvent.click(screen.getByText(m.clear))
  expect(download.disabled).toBe(true)
})
test("rejects oversized and non-UTF8 files, then reads a replacement", async () => {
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
  open(new TextEncoder().encode(m.sample))
  await screen.findByText(m.count.replace("{n}", "2"))
})
test("limits the displayed text without truncating the downloaded bank", () => {
  render(<Tool lang="en" messages={m} />)
  const value = header + "Which?,one,two,,A\n".repeat(500)
  fireEvent.change(screen.getByLabelText(m.input), { target: { value } })
  expect(screen.getByText(m.preview)).toBeTruthy()
  const preview = screen.getByLabelText(m.output) as HTMLTextAreaElement
  fireEvent.click(screen.getByText(m.download))
  const blob = vi.mocked(downloadBlob).mock.calls.at(-1)![0]
  expect(blob.size).toBe(convert(value)!.text!.length)
  expect(preview.value.length).toBeLessThan(blob.size)
})
