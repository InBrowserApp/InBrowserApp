import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { PDFDocument, PrintScaling } from "pdf-lib"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import { initial, layout } from "./core/layout"
import { createCircles } from "./core/pdf"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
const sheet = (
  value: string,
  style: "single" | "grid" | "staggered",
  lang = "en"
) => layout({ ...initial, unit: "mm", value, layout: style }, lang).sheet!
test("fits exact and staggered rows with space for cutting and the check square", () => {
  const plain = layout(initial, "en").sheet!
  expect(plain.circles).toHaveLength(12)
  expect(plain.diameter).toBe(50.8)
  const shifted = sheet("５０，８", "staggered", "de")
  expect(shifted.circles).toHaveLength(15)
  expect(shifted.circles[0]!.x).toBeCloseTo(
    shifted.width - shifted.circles[5]!.x,
    12
  )
  expect(shifted.circles[3]!.x - shifted.circles[0]!.x).toBeCloseTo(26.9, 12)
  expect(sheet("64", "grid").circles).toHaveLength(9)
  expect(sheet("64.0001", "grid").circles).toHaveLength(6)
  expect(sheet("64", "staggered").circles).toHaveLength(10)
  expect(sheet("150", "staggered").circles).toEqual(
    sheet("150", "grid").circles
  )
  expect(sheet("٥٫٥", "single", "ar").circles).toEqual([{ x: 105, y: 148.5 }])
  expect(sheet("5", "grid").circles).toHaveLength(825)
  expect(sheet("198", "grid").circles[0]!.x).toBe(105)
})
test("does not resize or round a template to make it fit", () => {
  for (const value of ["1e2", "1,000", "", "0.12345", "NaN"])
    expect(layout({ ...initial, value }, "en").error).toBe("invalid")
  for (const value of ["0", "0.1968", "8"])
    expect(layout({ ...initial, value }, "en").error).toBe("range")
  expect(layout({ ...initial, value: "1.2347" }, "en").sheet!.diameter).toBe(
    31.36138
  )
  expect(
    layout({ ...initial, value: "8", paper: "letter" }, "en").sheet!.diameter
  ).toBe(203.2)
})
test("embeds one print-at-size page and keeps its localized title", async () => {
  for (const paper of ["a4", "letter"] as const) {
    const data = await createCircles(
      layout({ ...initial, paper, center: true }, "en").sheet!,
      "圆形模板"
    )
    const pdf = await PDFDocument.load(data)
    expect(pdf.getTitle()).toBe("圆形模板")
    expect(pdf.catalog.getOrCreateViewerPreferences().getPrintScaling()).toBe(
      PrintScaling.None
    )
    expect(pdf.getPageCount()).toBe(1)
    const p = pdf.getPage(0)
    expect((p.getWidth() * 25.4) / 72).toBeCloseTo(
      paper === "a4" ? 210 : 215.9,
      10
    )
    expect((p.getHeight() * 25.4) / 72).toBeCloseTo(
      paper === "a4" ? 297 : 279.4,
      10
    )
  }
})

function setup() {
  render(<Client title="Circles" lang="de" messages={m} />)
  const [mm, inches] = screen.getAllByRole<HTMLInputElement>("textbox")
  return {
    mm: mm!,
    inches: inches!,
    button: screen.getByRole<HTMLButtonElement>("button"),
  }
}
test("keeps both units linked, hides stale output and restores it after a paper change", () => {
  const { mm, inches, button } = setup()
  expect(mm.value).toBe("50,8")
  fireEvent.change(mm, { target: { value: "25,4" } })
  expect(inches.value).toBe("1")
  fireEvent.change(inches, { target: { value: "bad" } })
  expect(mm.value).toBe("")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(button.disabled).toBe(true)
  fireEvent.change(inches, { target: { value: "8" } })
  expect(screen.queryByRole("img")).toBeNull()
  expect(screen.getByRole("alert").textContent).toBe(
    m.range.replace("{max}", "198")
  )
  expect(mm.value).toBe("203,2")
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "letter" },
  })
  expect(screen.getByRole("img").querySelectorAll("circle")).toHaveLength(1)
  expect(button.disabled).toBe(false)
})
test("downloads both plain and marked sheets and retries a failed export", async () => {
  const { button } = setup()
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw Error()
  })
  fireEvent.click(button)
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  fireEvent.click(screen.getByLabelText(m.staggered))
  fireEvent.click(screen.getByRole("checkbox"))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.getByRole("img").querySelectorAll("path")).toHaveLength(15)
  fireEvent.click(button)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(2))
  const [file, name] = vi.mocked(downloadBlob).mock.calls[1]!
  expect(name).toBe("circles-50.8mm-a4-staggered-centers.pdf")
  expect(file.type).toBe("application/pdf")
  expect((await PDFDocument.load(await file.arrayBuffer())).getTitle()).toBe(
    "Circles"
  )
})
