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
import { createProtractor } from "./core/pdf"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
test.each([
  ["120", 4, 2],
  ["150", 3, 1],
  ["180", 2, 1],
] as const)(
  "fits complete %s mm cutouts on both paper sizes",
  (diameter, half, full) => {
    for (const paper of ["a4", "letter"] as const) {
      for (const shape of ["half", "full"] as const) {
        const page = layout({ ...initial, paper, shape, diameter })
        expect(page.count).toBe(shape === "half" ? half : full)
        expect(page.strokes.filter((s) => s.dashed)).toHaveLength(
          page.count * (shape === "half" ? 1 : 2)
        )
        expect(page.labels.filter((l) => l.text === "20 mm")).toHaveLength(
          page.count
        )
      }
    }
  }
)
test("keeps opposing scales aligned on the semicircle, with endpoints clear of the baseline", () => {
  const { labels, width, height } = layout({ ...initial, fill: false })
  const degrees = labels.slice(1)
  expect(degrees).toHaveLength(38)
  for (let i = 0; i <= 18; i++) {
    const outer = degrees[2 * i]!,
      inner = degrees[2 * i + 1]!
    expect([outer.text, inner.text]).toEqual([
      String(180 - i * 10),
      String(i * 10),
    ])
    expect(outer.inner).toBe(false)
    expect(inner.inner).toBe(true)
    if (i === 0 || i === 18) {
      const baseline = height / 2 + (75 - 2.5) / 2
      expect(Math.max(outer.y, inner.y)).toBeLessThan(baseline - 0.8)
    }
  }
  expect(degrees[18]?.x).toBeCloseTo(width / 2)
  expect(degrees[0]?.x).toBeGreaterThan(width / 2)
})
test.each(["1", "5"] as const)(
  "marks a full circle counterclockwise every %s degrees except the horizontal axis",
  (step) => {
    const page = layout({ ...initial, shape: "full", step })
    expect(
      page.labels
        .slice(1)
        .filter((_, i) => i % 9 === 0)
        .map((l) => l.text)
    ).toEqual(["0", "90", "180", "270"])
    const marks = Array.from(
      page.strokes.at(-1)!.path.matchAll(/M([\d.]+) ([\d.]+)L/g)
    )
    expect(marks).toHaveLength(360 / Number(step) - 2)
    for (const [i, match] of marks.entries()) {
      const x = Number(match[1]) - page.width / 2
      const y = page.height / 2 - Number(match[2])
      const angle = (Math.atan2(y, x) * 180) / Math.PI
      const expected = (i + 1) * Number(step)
      expect(Math.hypot(x, y)).toBeCloseTo(75, 4)
      expect(angle).toBeCloseTo(
        expected >= 180 ? expected + Number(step) - 360 : expected,
        4
      )
    }
  }
)
test("requests actual size on a single portrait A4 page", async () => {
  const doc = await PDFDocument.load(
    await createProtractor(layout(initial), "量角器")
  )
  expect(doc.getTitle()).toBe("量角器")
  expect(doc.getPageCount()).toBe(1)
  expect((doc.getPage(0).getWidth() * 25.4) / 72).toBeCloseTo(210)
  expect((doc.getPage(0).getHeight() * 25.4) / 72).toBeCloseTo(297)
  expect(doc.catalog.getOrCreateViewerPreferences().getPrintScaling()).toBe(
    PrintScaling.None
  )
})
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const select = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
test("previews as many copies as fit and exports the selected Letter template", async () => {
  render(<Client messages={m} title="Protractor" />)
  const image = screen.getByRole("img", { name: m.preview })
  const fill = screen.getByRole<HTMLInputElement>("checkbox", { name: m.fill })
  const copies = () => image.textContent?.match(/20 mm/g)?.length
  expect(copies()).toBe(3)
  select(m.paper, "letter")
  select(m.diameter, "120")
  expect(copies()).toBe(4)
  fireEvent.click(fill)
  expect(copies()).toBe(1)
  fireEvent.click(fill)
  select(m.shape, "full")
  expect(copies()).toBe(2)
  select(m.diameter, "180")
  expect(fill.disabled).toBe(true)
  expect(fill.checked).toBe(false)
  expect(copies()).toBe(1)
  select(m.diameter, "120")
  expect(fill.disabled).toBe(false)
  expect(fill.checked).toBe(true)
  expect(copies()).toBe(2)
  select(m.diameter, "180")
  select(m.step, "5")
  expect(image.getAttribute("viewBox")).toBe("0 0 215.9 279.4")
  fireEvent.click(button(m.download))
  expect(button(m.preparing).closest("fieldset")?.disabled).toBe(true)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(1))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("protractor-360-180mm-5deg-letter.pdf")
  expect(blob.type).toBe("application/pdf")
  const doc = await PDFDocument.load(await blob.arrayBuffer())
  expect(doc.getPage(0).getSize()).toEqual({
    width: expect.closeTo(612),
    height: expect.closeTo(792),
  })
})
test("keeps options after failure and lets the user retry", async () => {
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw Error("blocked")
  })
  render(<Client messages={m} title="Protractor" />)
  select(m.diameter, "120")
  fireEvent.click(button(m.download))
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  fireEvent.click(button(m.download))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenLastCalledWith(
      expect.any(Blob),
      "protractor-180-120mm-1deg-a4.pdf"
    )
  )
  expect(screen.queryByRole("alert")).toBeNull()
})
