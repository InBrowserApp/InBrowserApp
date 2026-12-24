import {
  cleanup,
  render,
  fireEvent,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Tool from "./client"
import { inspect, maxBytes } from "@workspace/raster-image/gif-inspect"
import { retime, timing } from "./core/timing"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
const header = [
  71, 73, 70, 56, 57, 97, 1, 0, 1, 0, 128, 0, 0, 0, 0, 0, 255, 255, 255,
]
const image = [44, 0, 0, 0, 0, 1, 0, 1, 0, 0, 2, 2, 68, 1, 0]
const control = (n: number) => [33, 249, 4, 9, n & 255, n >> 8, 0, 0]
const comment = [33, 254, 8, ...control(11), 0]
const input = new Uint8Array([
  ...header,
  ...control(12),
  ...comment,
  ...image,
  ...control(25),
  ...image,
  59,
])
function frames(bytes: Uint8Array) {
  const result = inspect(bytes)
  if (typeof result === "string") throw Error(result)
  return result.frames
}
test("only edits real delays and leaves a control pattern in a comment alone", async () => {
  const source = frames(input)
  const rate = timing(source, 200)
  expect(rate).toMatchObject({
    before: 37,
    after: 19,
    delays: [6, 13],
    changed: true,
  })
  const out = retime(new Blob([input]), source, rate.delays)
  expect([...new Uint8Array(await out.arrayBuffer())]).toEqual([
    ...header,
    ...control(6),
    ...comment,
    ...image,
    ...control(13),
    ...image,
    59,
  ])
})
test("adds missing delay blocks and uses browser timing at both extremes", async () => {
  const raw = new Uint8Array([
    ...header,
    ...image,
    ...control(1),
    ...image,
    ...control(65535),
    ...image,
    59,
  ])
  raw[4] = 55
  const source = frames(raw)
  const rate = timing(source, 25)
  expect(rate).toMatchObject({
    short: true,
    clamped: true,
    delays: [40, 40, 65535],
  })
  const out = retime(new Blob([raw]), source, rate.delays)
  expect(
    frames(new Uint8Array(await out.arrayBuffer())).map((f) => f.delay)
  ).toEqual(rate.delays)
  expect(timing(frames(input), 100).changed).toBe(false)
  expect(timing([{ delay: 2, insert: false, offset: 0 }], 400)).toMatchObject({
    changed: false,
    clamped: true,
  })
})
test("rejects static, oversized, unsupported and truncated GIFs", () => {
  for (let i = 0; i < input.length; i++)
    expect(inspect(input.slice(0, i))).toBe("invalid")
  for (const [index, value] of [
    [0, 0],
    [6, 0],
    [19, 12],
    [20, 1],
    [21, 9],
    [input.length - 6, 0],
    [input.length - 9, 0],
    [input.length - 11, 0],
    [input.length - 15, 1],
    [input.length - 13, 1],
    [input.length - 5, 0],
    [input.length - 6, 9],
  ] as const) {
    const bytes = input.slice()
    bytes[index] = value
    expect(inspect(bytes)).toBe("invalid")
  }
  expect(inspect(new Uint8Array([...header, ...image, 59]))).toBe("invalid")
  const large = input.slice()
  large[7] = 17
  expect(inspect(large)).toBe("limit")
  expect(
    inspect(new Uint8Array([...header, ...Array(501).fill(image).flat(), 59]))
  ).toBe("limit")
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
function setup() {
  vi.stubGlobal(
    "createImageBitmap",
    vi.fn().mockResolvedValue({ width: 1, height: 1, close: vi.fn() })
  )
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage: vi.fn(),
  } as unknown as CanvasRenderingContext2D)
  vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue(
    "data:image/png;base64,AAAA"
  )
  const { container } = render(<Tool lang="en" messages={m} />)
  return (file: Partial<File>) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file] },
    })
}
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
test("plays only on request, stops on change and saves the adjusted file", async () => {
  setup()(new File([input], "clip.GIF"))
  await screen.findByRole("slider")
  click(m.play)
  await screen.findByText(m.stop)
  click("2×")
  expect(screen.getByText(m.stop)).toBeTruthy()
  click("1×")
  expect(screen.getByText(m.play)).toBeTruthy()
  click(m.play)
  click(m.stop)
  expect(screen.getByText(m.download).closest("button")!.disabled).toBe(true)
  fireEvent.change(screen.getByRole("slider"), { target: { value: "50" } })
  click(m.download)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "clip-50pct.gif"
    )
  )
})
test("limits before reading and ignores a late load after replacement", async () => {
  const upload = setup()
  let finish!: (data: ArrayBuffer) => void
  upload({
    arrayBuffer: () =>
      new Promise<ArrayBuffer>((resolve) => {
        finish = resolve
      }),
  })
  upload({ size: maxBytes + 1 })
  finish(input.buffer)
  await screen.findByText(m.limit)
  upload(new File(["abc"], "bad.gif"))
  await screen.findByText(m.invalid)
  upload({
    arrayBuffer: async () => {
      throw new Error()
    },
  })
  await screen.findByText(m.invalid)
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({ blob: async () => new Blob([input]) })
  )
  click(m.example)
  await screen.findByText(m.sample)
})
test("distributes rounding without accumulating drift or compensating beyond limits", () => {
  for (const [delay, percent] of [
    [5, 200],
    [3, 120],
  ] as const) {
    const result = timing(
      Array.from({ length: 100 }, () => ({ delay, offset: 0, insert: false })),
      percent
    )
    expect(result.changed).toBe(true)
    expect(result.after).toBe(250)
    expect(result.delays).toEqual(Array(50).fill([3, 2]).flat())
  }
  const bounded = timing(
    [2, 5, 2, 5].map((delay) => ({ delay, offset: 0, insert: false })),
    200
  )
  expect(bounded.delays).toEqual([2, 3, 2, 2])
})
