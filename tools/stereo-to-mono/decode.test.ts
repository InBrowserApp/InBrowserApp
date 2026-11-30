import { encodeWav } from "@workspace/pcm-audio"
import { Input } from "mediabunny"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { decodeStereoFile } from "./decode"

const decode = vi.fn()
const create = vi.fn()

beforeEach(() => {
  vi.stubGlobal(
    "OfflineAudioContext",
    class {
      decodeAudioData = decode
      constructor(...args: unknown[]) {
        create(...args)
      }
    }
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

it("asks the browser to decode PCM at the source sample rate", async () => {
  const signal = Float32Array.of(0, 0.25)
  const file = new File([encodeWav([signal, signal], 44_100, 0)], "stereo.wav")
  await decodeStereoFile(file)
  expect(create).toHaveBeenCalledWith(2, 1, 44_100)
  expect(decode).toHaveBeenCalledWith(expect.any(ArrayBuffer))
})

it("tries browser decoding at 48 kHz when the format is unrecognized", async () => {
  const file = new File(["unknown"], "browser-audio")
  await decodeStereoFile(file)
  expect(create).toHaveBeenCalledWith(2, 1, 48_000)
  expect(decode).toHaveBeenCalledOnce()
})

it("tries browser decoding if the metadata reader finds no track", async () => {
  vi.spyOn(Input.prototype, "getPrimaryAudioTrack").mockResolvedValue(null)
  const file = new File(["unknown"], "browser-audio")
  await decodeStereoFile(file)
  expect(create).toHaveBeenCalledWith(2, 1, 48_000)
  expect(decode).toHaveBeenCalledOnce()
})
