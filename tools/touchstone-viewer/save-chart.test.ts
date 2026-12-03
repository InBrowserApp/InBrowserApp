import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { saveChart } from "./save-chart"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

function mockExport(png: Blob | null) {
  vi.stubGlobal(
    "Image",
    class {
      width = 440
      height = 440
      async decode() {}
    }
  )
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:touchstone-chart")
  const revoke = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg")
  const canvas = document.createElement("canvas")
  const drawImage = vi.fn()
  const fillText = vi.fn()
  Object.defineProperties(canvas, {
    getContext: { value: () => ({ drawImage, fillText, fillRect: vi.fn() }) },
    toBlob: { value: (done: BlobCallback) => done(png) },
  })
  vi.spyOn(document, "createElement").mockReturnValue(canvas)
  return { svg, canvas, revoke, drawImage, fillText }
}

it("downloads the rendered chart with its marker caption and releases the temporary image", async () => {
  const png = new Blob(["PNG"], { type: "image/png" })
  const { svg, canvas, revoke, drawImage, fillText } = mockExport(png)
  await saveChart(svg, "report-smith.png", "Frequency marker 1 GHz")
  expect(canvas.width).toBe(880)
  expect(canvas.height).toBeGreaterThan(880)
  expect(drawImage).toHaveBeenCalledOnce()
  expect(fillText).toHaveBeenCalledWith(
    "Frequency marker 1 GHz",
    440,
    expect.any(Number),
    expect.any(Number)
  )
  expect(downloadBlob).toHaveBeenCalledWith(png, "report-smith.png")
  expect(revoke).toHaveBeenCalledWith("blob:touchstone-chart")
})

it("releases the temporary image on encoding failure", async () => {
  const { svg, revoke } = mockExport(null)
  await expect(
    saveChart(svg, "report.png", "Frequency marker 1 GHz")
  ).rejects.toThrow("Could not encode the chart")
  expect(downloadBlob).not.toHaveBeenCalled()
  expect(revoke).toHaveBeenCalledWith("blob:touchstone-chart")
})
