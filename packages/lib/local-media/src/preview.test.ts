import { expect, it, vi } from "vitest"
import { hasSingleVideoTrack } from "./preview"

const fake = vi.hoisted(() => ({ getVideoTracks: vi.fn(), dispose: vi.fn() }))
vi.mock("mediabunny", () => ({
  Input: class {
    getVideoTracks = fake.getVideoTracks
    dispose = fake.dispose
  },
  BlobSource: class {},
  MP4: {},
  QTFF: {},
  WEBM: {},
  MATROSKA: {},
}))

it("enables native preview only for a source with one video track", async () => {
  const file = new File([], "clip.mov")
  fake.getVideoTracks
    .mockResolvedValueOnce([{}])
    .mockResolvedValueOnce([{}, {}])
    .mockRejectedValueOnce(new Error("Unreadable container"))
  expect(await hasSingleVideoTrack(file)).toBe(true)
  expect(await hasSingleVideoTrack(file)).toBe(false)
  expect(await hasSingleVideoTrack(file)).toBe(false)
  expect(fake.dispose).toHaveBeenCalledTimes(3)
})
