import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import { combine } from "./core/product"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)

function lines(n: number) {
  return Array.from({ length: n }, (_, i) => String(i)).join("\n")
}

test("keeps first occurrence and case per column, with the last column changing fastest", () => {
  const result = combine(["  A\r\na\rA", " A\n\n", "蓝\n🟩\n蓝"], " / ")!
  expect(result.count).toBe(4n)
  expect(result.text!()).toBe("A / A / 蓝\nA / A / 🟩\na / A / 蓝\na / A / 🟩")
  expect(combine(["A", "  \n "], "")).toBeNull()
})

test("keeps distinct choices even if joined text collides and protects spreadsheet cells", () => {
  const result = combine(["a\nab", "bc\nc"], "")!
  expect(result.preview).toBe("abc\nac\nabbc\nabc")
  const csv = combine([" =1+1\n+2\n-3\n@x", 'a,"b"'], "")!.csv!(["A", "B"])
  expect(csv.split("\r\n")).toEqual([
    "A,B",
    ...["=1+1", "+2", "-3", "@x"].map((item) => `'${item},"a,""b"""`),
    "",
  ])
})

test("protects alternate spreadsheet delimiters and hidden formula prefixes only in CSV", () => {
  const value = "test;=1+1\t \u200b＠x"
  const result = combine([value, "\u200b＝1"], "|")!
  expect(result.csv!(["A", "B"])).toBe(
    "A,B\r\ntest;'=1+1\t' \u200b＠x,'\u200b＝1\r\n"
  )
  expect(result.text!()).toBe(value + "|\u200b＝1")
})

test("clips only the preview without splitting emoji", () => {
  const value = "x".repeat(255) + "🍊" + "y".repeat(39000)
  const result = combine([value, lines(100)], "")!
  expect(result.preview.split("\n")[0]).toBe("x".repeat(255) + "…0")
  expect(result.text!().endsWith(value + "99")).toBe(true)
})

test("bounds preview separately from complete exports, including counts beyond safe integers", () => {
  const ok = combine([lines(250), lines(200)], "-")!
  expect(ok.preview.split("\n")).toHaveLength(100)
  expect(ok.text!().split("\n")).toHaveLength(50000)
  const huge = combine(Array(6).fill(lines(1001)), "")!
  expect(huge.count).toBe(1001n ** 6n)
  expect(huge.csv).toBeUndefined()
  expect(huge.preview.split("\n")).toHaveLength(100)
  const long = combine(["x".repeat(40000), lines(100)], "")!
  expect(long.csv).toBeUndefined()
  expect(long.preview.startsWith("x".repeat(256) + "…")).toBe(true)
})

const button = (name: string) => screen.getByRole("button", { name })
const click = (name: string) => fireEvent.click(button(name))
const fill = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })

test("edits lists, focuses the added field and recovers from empty and oversized results", async () => {
  render(<Client lang="en" messages={m} />)
  expect(screen.getByLabelText(m.preview)).toHaveProperty(
    "value",
    "BK-S\nBK-M\nBK-L\nWH-S\nWH-M\nWH-L"
  )
  click(m.add)
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getByLabelText("List 3"))
  )
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fill("List 3", "A")
  fill(m.separator, "")
  click("Remove list 2")
  expect(screen.getByLabelText(m.preview)).toHaveProperty("value", "BKA\nWHA")
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(
    expect.any(Blob),
    "combinations.csv"
  )
  fill("List 1", lines(250))
  fill("List 2", lines(201))
  expect(screen.getByRole("alert")).toBeTruthy()
  expect(button(m.download)).toHaveProperty("disabled", true)
  click(m.add)
  click("Remove list 3")
  click(m.clear)
  click(m.example)
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.getByLabelText(m.separator)).toHaveProperty("value", "-")
})

test("clears copy feedback when the same number of rows changes", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  try {
    render(<Client lang="en" messages={m} />)
    click(m.copy)
    await screen.findByRole("button", { name: m.copied })
    fill("List 1", "Red\nBlue")
    click(m.copy)
    await screen.findByRole("button", { name: m.copied })
    expect(write).toHaveBeenLastCalledWith(
      "Red-S\nRed-M\nRed-L\nBlue-S\nBlue-M\nBlue-L"
    )
    fill(m.separator, "/")
    expect(button(m.copy)).toBeTruthy()
    fill("List 1", lines(101))
    click(m.copy)
    await screen.findByRole("button", { name: m.copied })
    fill("List 1", lines(100) + "\nchanged")
    expect(button(m.copy)).toBeTruthy()
  } finally {
    write.mockRestore()
  }
})

test("keeps CSV available when only the text separator exceeds the copy limit", () => {
  const lists = [20, 20, 10, 10].map(lines)
  const headers = ["A", "B", "C", "D"]
  const wide = combine(lists, "-".repeat(32))!
  const compact = combine(lists, "")!
  expect(wide.count).toBe(40000n)
  expect(wide.text).toBeUndefined()
  expect(wide.csv!(headers)).toBe(compact.csv!(headers))
  expect(compact.text!()).toContain("191999")
})

test("explains how to restore copying without blocking CSV", () => {
  render(<Client lang="en" messages={m} />)
  fill("List 1", "x".repeat(79))
  fill("List 2", lines(250))
  click(m.add)
  fill("List 3", lines(200))
  expect(button(m.download)).toHaveProperty("disabled", true)
  fill("List 1", "x".repeat(60))
  fill(m.separator, "-".repeat(32))
  screen.getByText(m.copyLimit)
  expect(button(m.copy)).toHaveProperty("disabled", true)
  expect(button(m.download)).toHaveProperty("disabled", false)
  fill(m.separator, "-")
  expect(button(m.copy)).toHaveProperty("disabled", false)
  expect(screen.queryByRole("alert")).toBeNull()
})
