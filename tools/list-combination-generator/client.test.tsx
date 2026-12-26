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
  expect(result.output!.text()).toBe(
    "A / A / 蓝\nA / A / 🟩\na / A / 蓝\na / A / 🟩"
  )
  expect(combine(["A", "  \n "], "")).toBeNull()
})

test("keeps distinct choices even if joined text collides and protects spreadsheet cells", () => {
  const result = combine(["a\nab", "bc\nc"], "")!
  expect(result.preview).toBe("abc\nac\nabbc\nabc")
  const csv = combine([" =1+1\n+2\n-3\n@x", 'a,"b"'], "")!.output!.csv([
    "A",
    "B",
  ])
  expect(csv).toBe(
    'A,B\r\n"\'=1+1","a,""b"""\r\n"\'+2","a,""b"""\r\n"\'-3","a,""b"""\r\n"\'@x","a,""b"""\r\n'
  )
})

test("bounds preview separately from complete exports, including counts beyond safe integers", () => {
  const ok = combine([lines(250), lines(200)], "-")!
  expect(ok.preview.split("\n")).toHaveLength(100)
  expect(ok.output!.text().split("\n")).toHaveLength(50000)
  const huge = combine(Array(6).fill(lines(1001)), "")!
  expect(huge.count).toBe(1001n ** 6n)
  expect(huge.output).toBeNull()
  expect(huge.preview.split("\n")).toHaveLength(100)
  const long = combine(["x".repeat(40000), lines(100)], "")!
  expect(long.output).toBeNull()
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
