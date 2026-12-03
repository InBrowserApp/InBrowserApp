import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import { chartPng } from "./export"
import m from "./messages/en.json"

vi.mock("./export", async (original) => ({
  ...(await original<typeof import("./export")>()),
  chartPng: vi.fn(async () => new Blob(["png"], { type: "image/png" })),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

function edit(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}

it("updates SD and SEM while keeping separate datasets when switching formats", () => {
  render(<Client messages={m} lang="en" />)
  const graph = screen.getByRole("img", { name: m.graph })
  expect(graph.querySelector("[data-error-bars] path")).toBeTruthy()
  edit(m.errorType, "sem")
  expect(graph.querySelector("desc")?.textContent).toContain(m.sem)
  edit(m.source, "Group,Reading\nA,5\nB,6\nB,8")
  expect(screen.getByText(m.oneMeasurement)).toBeTruthy()
  edit(m.inputFormat, "summary")
  expect(graph.querySelector("desc")?.textContent).toContain(m.provided)
  edit(m.source, "Group,Center,Error\nA,2,-1")
  expect(screen.queryByRole("img", { name: m.graph })).toBeNull()
  expect(
    within(screen.getByRole("status")).getByText(/Check the values in row 2/)
  ).toBeTruthy()
  edit(m.inputFormat, "replicates")
  expect(
    (screen.getByLabelText(m.source) as HTMLTextAreaElement).value
  ).toContain("B,8")
})

it("imports a spreadsheet file and exports axes, units and the stated error intervals", async () => {
  const { container } = render(<Client messages={m} lang="en" />)
  edit(m.inputFormat, "summary")
  fireEvent.change(container.querySelector('input[type="file"]')!, {
    target: {
      files: [new File(["X,Value,Lower,Upper\n0,10,1,3\n4,20,2,1"], "a.csv")],
    },
  })
  await waitFor(() =>
    expect(
      (screen.getByLabelText(m.source) as HTMLTextAreaElement).value
    ).toContain("4,20")
  )
  edit(m.xSpacing, "numeric")
  edit(m.xLabel, "Time")
  edit(m.xUnit, "min")
  edit(m.yLabel, "Mass")
  edit(m.yUnit, "mg")
  edit(m.title, "Mass over time")
  edit(m.errorLabel, "95% CI")
  fireEvent.click(screen.getByRole("button", { name: m.downloadSvg }))
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("error-bar-graph.svg")
  const markup = await blob.text()
  expect(markup).toContain("Time (min)")
  expect(markup).toContain("Mass (mg)")
  expect(markup).toContain("95% CI")
  expect(markup).toContain("Mass over time")
  fireEvent.click(screen.getByRole("button", { name: m.downloadPng }))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "error-bar-graph.png"
    )
  )
})

it("can recover from invalid data and a failed PNG export", async () => {
  render(<Client messages={m} lang="en" />)
  edit(m.source, "")
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  vi.mocked(chartPng).mockRejectedValueOnce(new Error("Encoder failure"))
  fireEvent.click(screen.getByRole("button", { name: m.downloadPng }))
  expect(await screen.findByText(m.exportFailed)).toBeTruthy()
  expect(screen.getByRole("button", { name: m.downloadSvg })).toBeTruthy()
})

it("accepts a dropped file without headers and preserves the last dataset if an import fails", async () => {
  const { container } = render(<Client messages={m} lang="en" />)
  fireEvent.click(screen.getByRole("checkbox", { name: m.header }))
  const editor = screen.getByLabelText(m.source)
  const file = new File(["A\t10\nB\t14"], "a.tsv")
  const transfer = { types: ["Files"], files: [file] }
  fireEvent.dragOver(editor, { dataTransfer: transfer })
  fireEvent.drop(editor, { dataTransfer: transfer })
  await waitFor(() =>
    expect(
      screen.getByRole("img", { name: m.graph }).querySelectorAll("circle")
    ).toHaveLength(2)
  )

  const unreadable = new File([""], "invalid.tsv")
  vi.spyOn(unreadable, "text").mockRejectedValue(new Error("File read error"))
  fireEvent.change(container.querySelector('input[type="file"]')!, {
    target: { files: [unreadable] },
  })
  expect(await screen.findByText(m.readFailed)).toBeTruthy()
  expect((editor as HTMLTextAreaElement).value).toBe("A\t10\nB\t14")
})

it("retains the complete label and its unit when the displayed text needs to fit", () => {
  render(<Client messages={m} lang="en" />)
  edit(m.yLabel, "Mean fluorescence intensity")
  edit(m.yUnit, "a.u.")
  const labels = Array.from(
    screen.getByRole("img", { name: m.graph }).querySelectorAll("text")
  )
  const yAxis = labels.find((label) =>
    label.getAttribute("transform")?.includes("rotate(-90)")
  )
  expect(yAxis?.lastChild?.textContent).toBe(
    "Mean fluorescence intensity (a.u.)"
  )
  expect(yAxis?.hasAttribute("textLength")).toBe(true)
})

it("includes the first valid row when data is pasted without headers", () => {
  render(<Client messages={m} lang="en" />)
  edit(m.source, "A,8\nA,10\nA,12")
  const mark = screen
    .getByRole("img", { name: m.graph })
    .querySelector("[data-error-bars] title")
  expect(mark?.textContent).toBe("A · 10")
  expect(
    (screen.getByRole("checkbox", { name: m.header }) as HTMLInputElement)
      .checked
  ).toBe(false)
  expect(screen.queryByRole("button", { name: m.example })).toBeNull()
})
