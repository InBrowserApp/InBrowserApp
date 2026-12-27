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
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

test.each([
  ["cube", 6, 12, 8],
  ["tetrahedron", 4, 6, 4],
  ["octahedron", 8, 12, 6],
  ["pyramid", 5, 8, 5],
  ["prism", 5, 9, 6],
] as const)(
  "%s has a connected net with one optional tab per join",
  (shape, faces, edges, vertices) => {
    const hinges = faces - 1
    const joins = edges - hinges
    for (const paper of ["a4", "letter"] as const)
      for (const edge of ["20", "50.8"])
        for (const tabs of [true, false]) {
          const sheet = layout({ ...initial, shape, paper, edge, tabs })
          expect(sheet).toMatchObject({ faces, edges, vertices })
          expect(sheet.cuts).toHaveLength(2 * joins)
          expect(sheet.folds).toHaveLength(hinges + (tabs ? joins : 0))
          const [scale, ...letters] = sheet.labels
          expect(scale!.text).toBe("20 mm")
          expect(letters.map((l) => l.text)).toEqual(
            Array.from({ length: joins }, (_, i) =>
              String.fromCharCode(65 + i)
            ).flatMap((letter) => [letter, letter])
          )
          let flaps = 0
          for (const path of [...sheet.cuts, ...sheet.folds]) {
            const coords = path
              .slice(1)
              .split(" L")
              .map((s) => s.split(" ").map(Number))
            for (const [x, y] of coords) {
              expect(x).toBeGreaterThan(6)
              expect(x).toBeLessThan(sheet.width - 6)
              expect(y).toBeGreaterThan(6)
              expect(y).toBeLessThan(sheet.squareY)
            }
            if (coords.length === 4) flaps++
            const [ax, ay] = coords[0]!
            const [bx, by] = coords.at(-1)!
            expect(Math.hypot(ax! - bx!, ay! - by!)).toBeCloseTo(
              Number(edge),
              4
            )
          }
          expect(flaps).toBe(tabs ? joins : 0)
        }
  }
)

test("previews the selected net and retries an export at actual size", async () => {
  render(<Client title="展开图" lang="de" messages={m} />)
  const button = screen.getByRole<HTMLButtonElement>("button")
  const image = screen.getByRole("img")
  expect(image.querySelectorAll("text")).toHaveLength(15)
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw Error()
  })
  fireEvent.click(button)
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  fireEvent.click(button)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(2))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(vi.mocked(downloadBlob).mock.calls[1]![1]).toBe(
    "cube-net-40mm-a4-tabs-letters.pdf"
  )
  fireEvent.click(screen.getByLabelText(m.prism))
  fireEvent.change(screen.getByLabelText(m.edge), { target: { value: "50.8" } })
  fireEvent.change(screen.getByLabelText(m.paper), {
    target: { value: "letter" },
  })
  expect(screen.getByText("50,8 mm (2 in)")).toBeTruthy()
  expect(image.querySelectorAll("text")).toHaveLength(11)
  fireEvent.click(screen.getByLabelText(m.tabs))
  expect(image.querySelectorAll("path[stroke-dasharray]")).toHaveLength(4)
  fireEvent.click(screen.getByLabelText(m.letters))
  expect(image.textContent).toBe("20 mm")
  fireEvent.click(button)
  expect(button.closest("fieldset")!.disabled).toBe(true)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(3))
  const [file, name] = vi.mocked(downloadBlob).mock.calls[2]!
  expect(name).toBe("prism-net-50.8mm-letter.pdf")
  expect(file.type).toBe("application/pdf")
  const pdf = await PDFDocument.load(await file.arrayBuffer())
  expect(pdf.getTitle()).toBe("展开图 · Triangular prism")
  expect(pdf.getPageCount()).toBe(1)
  expect(pdf.getPage(0).getWidth()).toBeCloseTo(612, 8)
  expect(pdf.getPage(0).getHeight()).toBeCloseTo(792, 8)
  expect(pdf.catalog.getOrCreateViewerPreferences().getPrintScaling()).toBe(
    PrintScaling.None
  )
})
