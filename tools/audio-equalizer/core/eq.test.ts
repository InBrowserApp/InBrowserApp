import { afterEach, expect, it, vi } from "vitest"
import { decode, equalize, exportWav, presets } from "./eq"
afterEach(() => vi.unstubAllGlobals())
it("checks size and duration before decoding and validates the real frame count and channels", async () => {
  const file = new File([], "test.wav")
  vi.spyOn(file, "arrayBuffer")
  const media = { duration: 302, onloadedmetadata: () => {} }
  vi.stubGlobal(
    "Audio",
    class {
      constructor() {
        return media
      }
    }
  )
  const decodeAudioData = vi.fn()
  vi.stubGlobal(
    "OfflineAudioContext",
    class {
      decodeAudioData = decodeAudioData
    }
  )
  const load = () => {
    const result = decode(file)
    media.onloadedmetadata()
    return result
  }
  expect(await decode({ size: 64 * 1024 ** 2 + 1 } as File)).toBe("unsupported")
  expect(await load()).toBe("unsupported")
  expect(file.arrayBuffer).not.toHaveBeenCalled()
  media.duration = 300
  const limit = { length: 48000 * 300, numberOfChannels: 2 }
  decodeAudioData
    .mockResolvedValueOnce({ ...limit, numberOfChannels: 3 })
    .mockResolvedValueOnce({ ...limit, length: limit.length + 1 })
    .mockResolvedValueOnce(limit)
  expect(await load()).toBe("unsupported")
  expect(await load()).toBe("unsupported")
  expect(await load()).toBe(limit)
})
it("skips flat bands, chains shelves and peaks and attenuates both channels together", async () => {
  const filters: {
    type: string
    frequency: { value: number }
    gain: { value: number }
  }[] = []
  const channels = [new Float32Array([0, 0.25]), new Float32Array([0, -1])]
  const buffer = {
    numberOfChannels: 2,
    length: 2,
    getChannelData: (i: number) => channels[i],
  } as unknown as AudioBuffer
  vi.stubGlobal(
    "OfflineAudioContext",
    class {
      createBufferSource() {
        return { connect: vi.fn(), start: vi.fn() }
      }
      createBiquadFilter() {
        const filter = {
          type: "",
          frequency: { value: 0 },
          gain: { value: 0 },
          connect: vi.fn(),
        }
        filters.push(filter)
        return filter
      }
      startRendering() {
        return buffer
      }
    }
  )
  expect(await equalize(buffer, presets.flat)).toBe(buffer)
  expect(exportWav(channels).reduction).toBe(0)
  expect(filters).toHaveLength(0)
  channels[1]![1] = -2
  await equalize(buffer, [6, 0, -3, 0, 4])
  const { output, reduction } = exportWav(channels)
  expect(filters.map((f) => [f.type, f.frequency.value, f.gain.value])).toEqual(
    [
      ["lowshelf", 80, 6],
      ["peaking", 1000, -3],
      ["highshelf", 10000, 4],
    ]
  )
  expect(reduction).toBeCloseTo(7.0206)
  const view = new DataView(await output.arrayBuffer())
  expect(view.getUint32(24, true)).toBe(48000)
  expect(view.getInt16(48, true)).toBe(3651)
  expect(view.getInt16(50, true)).toBe(-29205)
  channels[0]![0] = NaN
  expect(() => exportWav(channels)).toThrow("Invalid samples")
})
