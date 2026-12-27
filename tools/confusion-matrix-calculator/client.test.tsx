import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, pasteTable } from "./core/matrix"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("reads actual rows and predicted columns from a spreadsheet or CSV", () => {
  const expected = { tn: "90", fp: "10", fn: "20", tp: "80" }
  expect(pasteTable("90\t10\r\n20\t80\r\n")).toEqual(expected)
  expect(pasteTable("90, 10\n20, 80")).toEqual(expected)
  for (const s of ["1,2", "1,2,3\n4,5,6", "1,2\n3", "1,2\n3,4\n5,6"])
    expect(pasteTable(s)).toBeNull()
  const r = calculate(expected, "en").result!
  expect(r).toMatchObject({
    accuracy: "85%",
    recall: "80%",
    specificity: "90%",
    precision: "88.89%",
    fpr: "10%",
    total: "200",
    f1: "84.21%",
    balanced: "85%",
  })
})
test("accepts printed NumPy matrices and nested lists without guessing the shape", () => {
  const expected = { tn: "123", fp: "0", fn: "5", tp: "60" }
  expect(pasteTable("[[123   0]\n [  5  60]]\n")).toEqual(expected)
  expect(pasteTable("[[123, 0], [5, 60]]")).toEqual(expected)
  for (const s of [
    "[[1 2 3]\n [4 5 6]]",
    "[[1, 2, 3, 4]]",
    "[[1,2],[3]]",
    "[[1.5 2]\n [3 4]]",
  ])
    expect(pasteTable(s)).toBeNull()
})

test("distinguishes zero from an undefined denominator", () => {
  const scores = (text: string) => calculate(pasteTable(text)!, "en").result
  expect(scores("50,0\n0,0")).toMatchObject({
    accuracy: "100%",
    precision: null,
    recall: null,
    f1: null,
    balanced: null,
  })
  expect(scores("0,0\n5,0")).toMatchObject({
    recall: "0%",
    precision: null,
    f1: "0%",
    specificity: null,
    balanced: null,
  })
  expect(scores("90,0\n10,0")).toMatchObject({
    precision: null,
    recall: "0%",
    f1: "0%",
    balanced: "50%",
  })
})
test("validates integer counts and handles localized digits", () => {
  const zeros = { tn: "0", tp: "0", fp: "0", fn: "0" }
  expect(calculate(zeros, "en").error).toBe("zero")
  for (const tn of ["1e2", "0.1", "-1", "a", "1000000000000", "5".repeat(25)])
    expect(calculate({ ...zeros, tn }, "en").invalid).toEqual(["tn"])
  expect(calculate({ ...zeros, fn: " " }, "en").error).toBe("empty")
  expect(calculate({ ...zeros, tn: "１２", fp: "٢" }, "ar").result!.total).toBe(
    (14).toLocaleString("ar")
  )
})
test("edits, pastes, recovers, copies and restores the example", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const first = screen.getByLabelText<HTMLInputElement>("True negatives (TN)")
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const paste = (value: string) =>
    fireEvent.paste(first, { clipboardData: { getData: () => value } })
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("F1 score: 84.21%")
  )
  click(m.clear)
  expect(document.activeElement).toBe(first)
  screen.getByText(m.empty)
  click(m.example)
  expect([first.selectionStart, first.selectionEnd]).toEqual([0, 2])
  paste("5")
  paste("1,2,3\n4,5,6")
  screen.getByText(m.shape)
  expect(screen.queryByRole("button", { name: m.copy })).toBeNull()
  paste("9,0\n1,0")
  screen.getByText(m.undefined)
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Precision: —")
  )
  fireEvent.change(first, { target: { value: "-1" } })
  screen.getByText(m.invalid)
  paste("99999,1\n1,99999")
  screen.getByText("< 0.01%")
  expect(screen.getAllByText("> 99.99%").length).toBeGreaterThan(1)
})

test("preserves empty cells and rejects mixed delimiters and extra columns", () => {
  expect(pasteTable("1\t2\n3,400\t\r\n")).toEqual({
    tn: "1",
    fp: "2",
    fn: "3,400",
    tp: "",
  })
  expect(pasteTable("1\t2\n3,4")).toBeNull()
  expect(pasteTable("1\t2\n3\t4\t")).toBeNull()
})
test("allows single-cell paste and rounds balanced accuracy at ties", () => {
  render(<Calculator lang="en" messages={m} />)
  const first = screen.getByLabelText("True negatives (TN)")
  const paste = (value: string) =>
    fireEvent.paste(first, { clipboardData: { getData: () => value } })
  expect(paste("5\r\n")).toBe(true)
  paste("500050005001,499950005000\n0,0")
  expect(screen.getByText(m.accuracy).nextElementSibling?.textContent).toBe(
    "50%"
  )
  // (1/6000 + 1/30000) / 2 is exactly 0.01%.
  paste("1,5999\n29999,1")
  expect(screen.getByText(m.balanced).nextElementSibling?.textContent).toBe(
    "0.01%"
  )
  paste("1,4\n39,41")
  screen.getByText("35.63%")
  paste("1,79\n34,46")
  expect(screen.getByText(m.balanced).nextElementSibling?.textContent).toBe(
    "29.38%"
  )
})
