import { beforeEach, expect, it, vi } from "vitest"
import { openPgs } from "./pgs"

const api = vi.hoisted(() => ({
  init: vi.fn(),
  load: vi.fn(),
  getTimestamps: vi.fn(),
  getCueCompositionCount: vi.fn(),
  renderAtIndex: vi.fn(),
  clearCache: vi.fn(),
  dispose: vi.fn(),
  frameImage: vi.fn(),
}))
vi.mock("libbitsub/pkg", () => ({
  default: api.init,
  PgsParser: class {
    count = 6
    parse = api.load
    getTimestamps = api.getTimestamps
    getCueCompositionCount = api.getCueCompositionCount
    renderAtIndex = api.renderAtIndex
    clearCache = api.clearCache
    free = api.dispose
  },
}))
vi.mock("./bitmap", () => ({ frameImage: api.frameImage }))
const valid = () => new File([Uint8Array.of(80, 71)], "track.sup")

beforeEach(() => {
  vi.resetAllMocks()
  api.init.mockResolvedValue({})
})

it("keeps display timing, drops clear and zero-length sets, and exposes unterminated cues", async () => {
  const times = [1023, 3017, 4263, 4263, 6458, 7006]
  api.getTimestamps.mockReturnValue(Float64Array.from(times))
  api.getCueCompositionCount.mockImplementation((i: number) =>
    i === 4 || i === 1 ? 0 : 1
  )
  const pixel = { width: 1, height: 1 } as ImageData
  const free = vi.fn()
  api.renderAtIndex.mockReturnValueOnce({ free })
  api.frameImage.mockReturnValueOnce(pixel)
  const track = await openPgs(valid())
  expect(track.cues).toEqual([
    { index: 0, start: 1023, end: 3017 },
    { index: 3, start: 4263, end: 6458 },
    { index: 5, start: 7006, end: null },
  ])
  expect(api.renderAtIndex).not.toHaveBeenCalled()
  expect(track.image(3)).toBe(pixel)
  expect(free).toHaveBeenCalledOnce()
  expect(track.image(5)).toBeUndefined()
  api.renderAtIndex.mockReturnValueOnce({ free })
  api.frameImage.mockImplementationOnce(() => {
    throw new Error("Invalid pixels")
  })
  expect(track.image(3)).toBeUndefined()
  expect(api.clearCache).toHaveBeenCalledTimes(2)
  track.dispose()
  expect(api.dispose).toHaveBeenCalledOnce()
})

it("rejects other files early and disposes failed parses", async () => {
  await expect(openPgs(new File(["x"], "fake.sup"))).rejects.toThrow(
    "Expected a PGS"
  )
  await expect(openPgs(new File(["PX"], "fake.sup"))).rejects.toThrow(
    "Expected a PGS"
  )
  api.load.mockImplementation(() => {
    throw new Error("parse error")
  })
  await expect(openPgs(valid())).rejects.toThrow("parse error")
  expect(api.dispose).toHaveBeenCalledOnce()
})
