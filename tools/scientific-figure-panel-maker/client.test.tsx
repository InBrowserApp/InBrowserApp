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
import { figurePng } from "./files"
import m from "./messages/en.json"

vi.mock("./files", async (original) => {
  const files = await original<typeof import("./files")>()
  return {
    ...files,
    readPanel: vi.fn(async (file: File, id: number) => {
      if (file.name === "bad.png") throw new Error("Invalid image")
      return {
        id,
        name: file.name,
        src: "data:image/png;base64,test",
        width: 420,
        height: 300,
      }
    }),
    figurePng: vi.fn(async () => new Blob(["png"], { type: "image/png" })),
  }
})
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
  vi.restoreAllMocks()
})

function fileInput(container: HTMLElement) {
  return container.querySelector('input[type="file"]')!
}

it("imports images, preserves valid files on a partial failure and reorders panels", async () => {
  const { container } = render(<Client messages={m} lang="en" />)
  fireEvent.change(fileInput(container), {
    target: {
      files: ["first.png", "bad.png", "second.png"].map(
        (name) => new File(["image"], name, { type: "image/png" })
      ),
    },
  })
  await screen.findByText(
    "Could not open bad.png. Try a PNG, JPEG, or WebP image."
  )
  const panels = screen.getByRole("combobox", { name: m.panels })
  expect(
    within(panels).getByRole("option", { name: "Panel A · first.png" })
  ).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.later }))
  expect(
    within(panels).getByRole("option", { name: "Panel B · first.png" })
  ).toBeTruthy()
  fireEvent.change(screen.getByRole("combobox", { name: m.columns }), {
    target: { value: "1" },
  })
  fireEvent.change(screen.getByLabelText(m.gap), { target: { value: "38" } })
  expect((screen.getByLabelText(m.gap) as HTMLInputElement).value).toBe("38")
  fireEvent.click(screen.getByRole("button", { name: m.remove }))
  expect(
    within(panels).getByRole("option", { name: "Panel A · second.png" })
  ).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.remove }))
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: m.addImages })
  )
})

it("calibrates a panel and exports its scale and labels without selection artwork", async () => {
  const { container } = render(<Client messages={m} lang="en" />)
  fireEvent.change(fileInput(container), {
    target: { files: [new File(["a"], "a.png", { type: "image/png" })] },
  })
  const png = (await screen.findByRole("button", {
    name: m.downloadPng,
  })) as HTMLButtonElement
  const svg = screen.getByRole("button", { name: m.downloadSvg })
  fireEvent.click(screen.getByRole("checkbox", { name: m.scaleBar }))
  expect(png.disabled).toBe(true)
  expect(screen.getByText(/Enter both reference lengths/)).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.referencePixels), {
    target: { value: "120" },
  })
  fireEvent.change(screen.getByLabelText(m.knownLength), {
    target: { value: "30" },
  })
  fireEvent.change(screen.getByLabelText(m.barLength), {
    target: { value: "10" },
  })
  fireEvent.change(screen.getByLabelText(m.unit), { target: { value: "mm" } })
  expect(png.disabled).toBe(false)
  expect(screen.getByText("10 mm")).toBeTruthy()

  fireEvent.click(svg)
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("scientific-figure.svg")
  const text = await blob.text()
  expect(text).toContain("data:image/png;base64,test")
  expect(text).toContain("10 mm")
  expect(text).not.toContain("data-preview")
  fireEvent.click(png)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "scientific-figure.png"
    )
  )

  fireEvent.click(screen.getByRole("checkbox", { name: m.scaleBar }))
  expect(screen.queryByText("10 mm")).toBeNull()
  fireEvent.click(screen.getByRole("checkbox", { name: m.scaleBar }))
  expect(screen.getByText("10 mm")).toBeTruthy()
})

it("uses the example to select a panel in the preview and recover from a PNG export error", async () => {
  const context = {
    fillRect: vi.fn(),
    beginPath: vi.fn(),
    ellipse: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
  }
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    context as unknown as CanvasRenderingContext2D
  )
  vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue(
    "data:image/png;base64,example"
  )
  vi.mocked(figurePng).mockRejectedValueOnce(new Error("PNG encoder"))
  render(<Client messages={m} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  const previews = screen
    .getByRole("img", { name: m.preview })
    .querySelectorAll("image")
  fireEvent.click(previews[1]!)
  const picker = screen.getByRole("combobox", {
    name: m.panels,
  }) as HTMLSelectElement
  expect(picker.value).toBe("2")
  fireEvent.click(screen.getByRole("button", { name: m.earlier }))
  expect(
    within(picker).getByRole("option", { name: "Panel A · Sample image 2" })
  ).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.downloadPng }))
  expect(await screen.findByText(m.exportFailed)).toBeTruthy()
  expect(downloadBlob).not.toHaveBeenCalled()
})
