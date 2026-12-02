import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import VideoWatermark from "./client"
import { readLogo } from "./logo"
import { readFrame, watermarkVideo } from "./media"
import messages from "./messages/en.json"
import type { Logo } from "./logo"

vi.mock("./media", () => ({ readFrame: vi.fn(), watermarkVideo: vi.fn() }))
vi.mock("./logo", () => ({ readLogo: vi.fn() }))
const prepare = vi.mocked(readFrame)
const decode = vi.mocked(readLogo)
const encode = vi.mocked(watermarkVideo)
const file = new File(["video"], "clip.mov", { type: "video/quicktime" })
const mark = new File(["logo"], "logo.png", { type: "image/png" })
const size = { width: 640, height: 360 }
const asset = { width: 160, height: 100, file: mark }
const blob = new Blob(["result"], { type: "video/mp4" })

beforeEach(() => {
  vi.resetAllMocks()
  prepare.mockResolvedValue({
    size,
    blob: new Blob(["frame"], { type: "image/png" }),
  })
  decode.mockResolvedValue(asset)
  encode.mockResolvedValue(blob)
})
afterEach(cleanup)

function setup() {
  const { container } = render(
    <VideoWatermark language="en" messages={messages} />
  )
  const inputs = () =>
    container.querySelectorAll<HTMLInputElement>('input[type="file"]')
  return {
    video: (next = file) =>
      fireEvent.change(inputs()[0]!, { target: { files: [next] } }),
    logo: (next = mark) =>
      fireEvent.change(inputs()[1]!, { target: { files: [next] } }),
  }
}

const button = (name: string) => screen.getByRole("button", { name })
const preview = () => screen.findByRole("img", { name: messages.frame })
const download = () => screen.findByRole("link", { name: messages.download })

it("uses a single preview and exports the selected placement, size and opacity", async () => {
  const pick = setup()
  pick.video()
  expect(screen.getByRole("status").textContent).toBe(messages.loading)
  const stage = await preview()
  expect(screen.queryByRole("button", { name: messages.export })).toBeNull()
  pick.logo()
  expect(screen.getByRole("status").textContent).toBe(messages.logoLoading)
  const position = await screen.findByRole("combobox", {
    name: messages.position,
  })
  fireEvent.change(position, { target: { value: "topLeft" } })
  fireEvent.change(screen.getByRole("slider", { name: messages.size }), {
    target: { value: "50" },
  })
  fireEvent.change(screen.getByRole("slider", { name: messages.opacity }), {
    target: { value: "60" },
  })
  expect(stage.querySelectorAll("img")[1]?.style.opacity).toBe("0.6")
  fireEvent.click(button(messages.export))
  expect(await download()).toHaveProperty("download", "clip-watermarked.mp4")
  expect(screen.getByLabelText(messages.preview)).toHaveProperty(
    "controls",
    true
  )
  expect(screen.queryByRole("img", { name: messages.frame })).toBeNull()
  expect(encode).toHaveBeenCalledWith(
    file,
    mark,
    size,
    { x: 10, y: 10, width: 180, height: 112 },
    60,
    expect.any(AbortSignal)
  )
  fireEvent.change(position, { target: { value: "center" } })
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
  expect(await preview()).toBeTruthy()
})

it("recovers from invalid video, logo and export without losing the settings", async () => {
  const pick = setup()
  prepare.mockRejectedValueOnce(new Error("Bad video"))
  pick.video()
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.sourceError
  )
  pick.video(new File(["video"], "second.mov"))
  await preview()
  decode.mockRejectedValueOnce(new Error("Bad logo"))
  pick.logo()
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.logoError
  )
  pick.logo()
  await screen.findByRole("button", { name: messages.export })
  encode.mockRejectedValueOnce(new Error("Export failed"))
  fireEvent.click(button(messages.export))
  expect((await screen.findByRole("alert")).textContent).toBe(messages.failed)
  expect(
    screen.getByRole("combobox", { name: messages.position })
  ).toHaveProperty("value", "bottomRight")
  fireEvent.click(button(messages.export))
  const ready = await download()
  expect(ready).toHaveProperty("download", "second-watermarked.mp4")
  const href = ready.getAttribute("href")
  decode.mockRejectedValueOnce(new Error("Bad replacement"))
  pick.logo(new File(["bad"], "invalid.png"))
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.logoError
  )
  expect(screen.getByText("logo.png")).toBeTruthy()
  expect((await download()).getAttribute("href")).toBe(href)
  expect(screen.getByLabelText(messages.preview)).toHaveProperty(
    "controls",
    true
  )
})

it("ignores superseded logo and cancelled worker results", async () => {
  const pick = setup()
  let resolveFrame!: (result: Awaited<ReturnType<typeof readFrame>>) => void
  prepare.mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        resolveFrame = resolve
      })
  )
  pick.video()
  expect(button(messages.chooseLogo)).toHaveProperty("disabled", false)
  let resolveLogo!: (value: Logo) => void
  decode.mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        resolveLogo = resolve
      })
  )
  pick.logo(new File(["old"], "obsolete.png"))
  pick.logo()
  await screen.findByText("logo.png")
  expect(screen.queryByRole("button", { name: messages.export })).toBeNull()
  await act(async () => resolveLogo({ ...asset, width: 100, height: 200 }))
  expect(screen.queryByText("obsolete.png")).toBeNull()
  await act(async () => resolveFrame({ size, blob }))
  await screen.findByRole("button", { name: messages.export })
  let resolveVideo!: (value: Blob) => void
  encode.mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        resolveVideo = resolve
      })
  )
  fireEvent.click(button(messages.export))
  await waitFor(() => expect(encode).toHaveBeenCalledOnce())
  fireEvent.click(button(messages.cancel))
  expect(encode.mock.calls[0]![5].aborted).toBe(true)
  await act(async () => resolveVideo(blob))
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
  expect(button(messages.export)).toHaveProperty("disabled", false)
})
