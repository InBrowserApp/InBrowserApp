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
import { initial, layout, edges } from "./core/layout"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

test("centers each grid and keeps a full margin around the ink", () => {
  for (const paper of ["a4", "letter"] as const)
    for (const landscape of [false, true])
      for (const axis of ["vertical", "horizontal"] as const)
        for (const edge of edges) {
          const options = { ...initial, paper, landscape, axis, edge }
          const { dots, width, height, radius } = layout({
            ...options,
            style: "dots",
          })
          const { lines } = layout(options)
          const distance = dots.map((p) =>
            Math.hypot(p.x - width / 2, p.y - height / 2)
          )
          expect(distance.filter((d) => d < 1e-8)).toHaveLength(1)
          expect(
            distance.filter((d) => Math.abs(d - edge) < 1e-8)
          ).toHaveLength(6)
          expect(
            distance.filter((d) => d > 1e-8 && d < edge - 1e-8)
          ).toHaveLength(0)
          expect(
            dots.every(
              (p) =>
                Math.min(p.x, p.y, width - p.x, height - p.y) >= 10 + radius
            )
          ).toBe(true)
          expect(
            lines.every(({ start, end }) =>
              [start, end].every(
                ({ x, y }) => Math.min(x, y, width - x, height - y) > 10.4
              )
            )
          ).toBe(true)
          const angles = new Set(
            lines.map(
              ({ start: a, end: b }) =>
                (Math.round(
                  (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI
                ) +
                  180) %
                180
            )
          )
          expect(angles).toEqual(
            new Set(axis === "vertical" ? [30, 90, 150] : [0, 60, 120])
          )
        }
})
test("bold rules cross the center and repeat at five pitches", () => {
  const { lines, width, height } = layout({ ...initial, style: "major" })
  const strong = lines.filter((l) => l.weight === 0.34)
  const xx = strong.filter((l) => l.start.x === l.end.x).map((l) => l.start.x)
  expect(xx).toContain(width / 2)
  expect(xx[1]! - xx[0]!).toBeCloseTo(25 * Math.sqrt(3), 8)
  const yy = strong
    .filter((l) => l.start.x < l.end.x)
    .map(({ start }) => start.y - (start.x - width / 2) / Math.sqrt(3))
  expect(yy.some((y) => Math.abs(y - height / 2) < 1e-8)).toBe(true)
  expect(yy[1]! - yy[0]!).toBeCloseTo(50)
})
test("changes the sheet, zooms independently and retries a PDF download", async () => {
  render(<Client messages={m} lang="de" title="等轴测" />)
  const button = (name: string) => screen.getByRole("button", { name })
  const choose = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const img = screen.getByRole("img")
  expect(img.getAttribute("viewBox")).toBe("0 0 210 297")
  expect(img.querySelectorAll("line").length).toBeGreaterThan(60)
  expect(screen.getByText(/50 mm/)).toBeTruthy()
  fireEvent.click(button(m.zoomIn))
  expect(img.getAttribute("viewBox")).toBe("70 99 70 99")
  fireEvent.click(button(m.zoomOut))
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw Error()
  })
  fireEvent.click(button(m.download))
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  fireEvent.click(button(m.download))
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(2))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(vi.mocked(downloadBlob).mock.calls[1]![1]).toBe(
    "isometric-lines-vertical-10mm-blue-a4-portrait.pdf"
  )
  fireEvent.click(screen.getByLabelText(m.dots))
  choose(m.color, "gray")
  choose(m.paper, "letter")
  fireEvent.click(screen.getByLabelText(m.horizontal))
  choose(m.edge, "9.525")
  fireEvent.click(screen.getByLabelText(m.landscape))
  expect(screen.getByText(/47,625 mm \(1,875 in\)/)).toBeTruthy()
  expect(img.querySelectorAll("line")).toHaveLength(0)
  expect(img.querySelectorAll("circle").length).toBeGreaterThan(500)
  expect(img.getAttribute("viewBox")).toBe("0 0 279.4 215.9")
  fireEvent.click(button(m.zoomIn))
  fireEvent.click(button(m.download))
  expect(button(m.preparing).closest("fieldset")!.disabled).toBe(true)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(3))
  const [file, name] = vi.mocked(downloadBlob).mock.calls[2]!
  expect(name).toBe(
    "isometric-dots-horizontal-9.525mm-gray-letter-landscape.pdf"
  )
  expect(file.type).toBe("application/pdf")
  const pdf = await PDFDocument.load(await file.arrayBuffer())
  expect(pdf.getTitle()).toBe("等轴测 · Dots")
  expect(pdf.getPageCount()).toBe(1)
  expect(pdf.getPage(0).getWidth()).toBeCloseTo(792, 8)
  expect(pdf.getPage(0).getHeight()).toBeCloseTo(612, 8)
  expect(pdf.catalog.getOrCreateViewerPreferences().getPrintScaling()).toBe(
    PrintScaling.None
  )
})
