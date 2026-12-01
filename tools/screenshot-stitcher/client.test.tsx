import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import ScreenshotStitcher from "./client"
import { STRIP_WIDTH } from "./core/stitch"
import { exportStitch, readScreenshot } from "./images"
import messages from "./messages/en.json"

vi.mock("./images")
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const screenshot = (name: string) =>
  new File(["image"], name, { type: "image/png" })
const png = new Blob(["stitched"], { type: "image/png" })
const button = (name: string) => screen.getByRole("button", { name })
const row = (name: string) => within(screen.getByRole("listitem", { name }))

beforeEach(() => {
  vi.clearAllMocks()
  vi.mocked(readScreenshot).mockImplementation(async (file, id) => {
    if (file.name === "broken.png") throw new Error()
    return {
      file,
      id,
      width: file.name === "wide.png" ? 480 : 460,
      height: 300,
      png: true,
      strip: {
        height: 300,
        pixels: new Uint8ClampedArray(STRIP_WIDTH * 300 * 4),
        activity: new Uint8Array(300),
      },
    }
  })
  vi.mocked(exportStitch).mockResolvedValue(png)
})
afterEach(cleanup)

function setup() {
  const view = render(<ScreenshotStitcher messages={messages} lang="en" />)
  const input =
    view.container.querySelector<HTMLInputElement>("input[type=file]")!
  return (names: string[]) =>
    fireEvent.change(input, { target: { files: names.map(screenshot) } })
}

it("keeps manual joins in reading order and exports the visible region sizes", async () => {
  setup()(["first.png", "last.png"])
  await screen.findByText("460 × 600 px")
  expect(screen.getByText(messages.reviewOverlap)).toBeTruthy()
  fireEvent.change(screen.getByRole("spinbutton", { name: messages.overlap }), {
    target: { value: "100" },
  })
  expect(screen.getByText("460 × 500 px")).toBeTruthy()
  fireEvent.click(button(messages.download))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(png, "stitched-screenshot.png")
  )
  const [slices, height] = vi.mocked(exportStitch).mock.calls[0]!
  expect(slices.map(({ top, height }) => ({ top, height }))).toEqual([
    { top: 0, height: 300 },
    { top: 100, height: 200 },
  ])
  expect(height).toBe(500)
  fireEvent.click(
    row("last.png").getByRole("button", { name: messages.moveUp })
  )
  expect(screen.getAllByRole("listitem")[0]?.getAttribute("aria-label")).toBe(
    "last.png"
  )
  expect(screen.getByText("460 × 600 px")).toBeTruthy()
})

it("keeps good files after an invalid one and restores preview after removing a different width", async () => {
  const pick = setup()
  pick(["first.png", "broken.png", "wide.png", "last.png"])
  await screen.findByText(messages.widthError)
  expect(screen.getByText(messages.loadError)).toBeTruthy()
  expect(screen.queryByRole("button", { name: messages.download })).toBeNull()
  fireEvent.click(
    row("wide.png").getByRole("button", { name: messages.remove })
  )
  expect(screen.getByText("460 × 600 px")).toBeTruthy()
  vi.mocked(exportStitch).mockRejectedValueOnce(new Error())
  fireEvent.click(button(messages.download))
  await screen.findByText(messages.exportError)
})
