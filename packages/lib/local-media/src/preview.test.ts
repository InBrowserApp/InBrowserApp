import { expect, it, vi } from "vitest"
import { hasSingleVideoTrack } from "./preview"

const fake = vi.hoisted(() => ({
  getVideoTracks: vi.fn(),
  getAudioTracks: vi.fn(),
  dispose: vi.fn(),
}))
vi.mock("mediabunny", () => ({
  Input: class {
    getVideoTracks = fake.getVideoTracks
    getAudioTracks = fake.getAudioTracks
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

it("checks for audio-track ambiguity when the native preview plays sound", async () => {
  const file = new File([], "clip.mov")
  fake.getVideoTracks.mockResolvedValue([{}])
  fake.getAudioTracks.mockResolvedValueOnce([{}, {}]).mockResolvedValueOnce([])
  expect(
    await hasSingleVideoTrack(file, { requireSingleAudioTrack: true })
  ).toBe(false)
  expect(
    await hasSingleVideoTrack(file, { requireSingleAudioTrack: true })
  ).toBe(true)
  expect(fake.getAudioTracks).toHaveBeenCalledTimes(2)
})
