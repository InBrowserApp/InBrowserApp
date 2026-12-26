import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { loadStillPhotoSource } from "@workspace/raster-image/browser-canvas"
import Generator from "./client"
import { initial, styles } from "./core/glass"
import m from "./messages/en.json"

vi.mock("@workspace/raster-image/browser-canvas", () => ({
  loadStillPhotoSource: vi.fn(),
}))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
test("emits solid defaults, translucent rules and a reduced transparency override", () => {
  const { base, css } = styles({
    ...initial,
    dark: true,
    opacity: 0,
    blur: 0,
    radius: 64,
  })
  expect(base).toContain("color: #ffffff")
  expect(base).toContain("background-color: rgb(15, 23, 42)")
  expect(base).not.toContain("backdrop-filter")
  expect(css).toContain("rgba(15, 23, 42, 0)")
  expect(css).toContain("border-radius: 64px")
  expect(css).toContain("-webkit-backdrop-filter: blur(0px) saturate(135%)")
  expect(
    css.split("@media (prefers-reduced-transparency: reduce)")[1]
  ).toContain("backdrop-filter: none")
})
test("comparison does not change copied CSS, and editing leaves fallback mode", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Generator messages={m} />)
  click(m.dark)
  const box = screen.getByRole("checkbox")
  fireEvent.click(box)
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(styles({ ...initial, dark: true }).css)
  fireEvent.change(screen.getByRole("slider", { name: m.blur }), {
    target: { value: "30" },
  })
  expect(box).toHaveProperty("checked", false)
  expect(screen.getByRole("code").textContent).toContain("blur(30px)")
  click(m.reset)
  expect(screen.getByRole("code").textContent).toBe(styles(initial).css)
})
test("downscales a local image, cleans up the decoder and keeps CSS private", async () => {
  const cleanupImage = vi.fn()
  const drawImage = vi.fn()
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage,
  } as unknown as CanvasRenderingContext2D)
  vi.mocked(loadStillPhotoSource)
    .mockResolvedValueOnce({
      width: 2800,
      height: 1200,
      image: new Image(),
      cleanup: cleanupImage,
    })
    .mockRejectedValueOnce(new Error("invalid image"))
  const { container } = render(<Generator messages={m} />)
  const upload = () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File(["x"], "private.png")] },
    })
  upload()
  await waitFor(() => expect(cleanupImage).toHaveBeenCalledOnce())
  expect(drawImage).toHaveBeenCalledWith(expect.anything(), 0, 0, 1400, 600)
  expect(container.querySelector("canvas")?.hidden).toBe(false)
  upload()
  expect((await screen.findByRole("alert")).textContent).toBe(m.error)
  expect(screen.getByRole("code").textContent).toBe(styles(initial).css)
  click(m.sample)
  expect(container.querySelector("canvas")?.hidden).toBe(true)
})
