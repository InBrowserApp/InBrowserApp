import { FitEncoder, FitBaseType } from "fit-file-parser"
import { expect, test, vi } from "vitest"
import type { Result } from "./convert"
import "./worker"

function fit(type = 4) {
  return new FitEncoder().writeMessage(0, [
    { number: 0, value: type, size: 1, baseType: FitBaseType.Enum },
  ])
}
async function read(...parts: Uint8Array[]) {
  const post = vi.spyOn(self, "postMessage").mockImplementation(() => {})
  const data = new File(
    parts.map((p) => p.slice().buffer),
    "test.fit"
  )
  await self.onmessage!(new MessageEvent("message", { data }))
  const result = post.mock.calls[0]![0] as Result
  post.mockRestore()
  return result
}
test("uses enhanced readings, fractional cadence and UTC with standard units", async () => {
  const bytes = fit()
    .writeMessage(
      20,
      [
        [253, 134, 4, 1100000000],
        [3, 2, 1, 120],
        [4, 2, 1, 79],
        [53, 2, 1, 64],
        [5, 134, 4, 1234],
        [7, 132, 2, 100],
        [2, 132, 2, 2411],
        [6, 132, 2, 3456],
        [13, 1, 1, -5],
        [73, 134, 4, 6789],
        [78, 134, 4, 2409],
      ].map(([number, baseType, size, value]) => ({
        number: number!,
        baseType: baseType!,
        size: size!,
        value: value!,
      }))
    )
    .close()
  const x = await read(bytes)
  if (typeof x === "string") throw Error(x)
  expect(x.gps).toBeUndefined()
  expect(await x.basic!.file.text()).toContain(
    "record_index,timestamp_utc,heart_rate_bpm,power_w,cadence_rpm,distance_m,speed_m_s,altitude_m,temperature_c\r\n1,2024-11-08T11:33:20.000Z,120,100,79.5,12.34,6.789,-18.2,-5\r\n"
  )
})
test("separates chained files, leaves gaps blank and keeps zero", async () => {
  const a = fit(6)
    .writeMessage(20, [
      { number: 0, value: 536870912, size: 4, baseType: FitBaseType.Sint32 },
      { number: 1, value: -1073741824, size: 4, baseType: FitBaseType.Sint32 },
    ])
    .close()
  const b = fit()
    .writeMessage(20, [
      { number: 7, value: 0, size: 2, baseType: FitBaseType.Uint16 },
      { number: 253, value: 100, size: 4, baseType: FitBaseType.Uint32 },
    ])
    .close()
  const x = await read(a, b)
  if (typeof x === "string") throw Error(x)
  expect(await x.basic!.file.text()).toContain(
    "file_index,record_index,power_w\r\n1,1,\r\n2,1,0\r\n"
  )
  expect(await x.gps?.file.text()).toContain(
    "power_w,latitude,longitude\r\n1,1,,45,-90\r\n2,1,0,,\r\n"
  )
})
test("rejects unsupported, empty, corrupt and oversized files", async () => {
  expect(await read(fit(2).close())).toBe("invalid")
  expect(await read(fit().close())).toBe("empty")
  expect(await read(fit().close().slice(0, -1))).toBe("invalid")
  expect(await read(new Uint8Array(8 * 1024 * 1024 + 1))).toBe("limit")
})
test("ignores custom power without removing native watts from other samples", async () => {
  // Garmin SDK fixture with 99 native watts followed by a developer field named power.
  const bytes = Uint8Array.from(
    atob(
      "DiDnUmsAAAAuRklUi/FAAAAAAAEAAQAABEEAAM8AAgMBAgEQDQEAAAECAwQFBgcICQoLDA0OD0IAAM4ABQABAgEBAgIBAgMGBwgCBwIAAYRwb3dlcgBXAEMAABQAAgMBAgcChAN7YwBkAAAUAAEDAQIBAQIABH5NAQEb"
    ),
    (c) => c.charCodeAt(0)
  )
  const x = await read(bytes)
  if (typeof x === "string") throw Error(x)
  expect(await x.basic!.file.text()).toContain("1,123,99\r\n2,126,\r\n")
})
test("expands compressed speed and distance across a 256 m rollover per file", async () => {
  // Garmin SDK: 3.5 m/s with only compressed_speed_distance and timestamp.
  const bytes = Uint8Array.from(
    atob(
      "DiDnUj8AAAAuRklUjz5AAAAAAAEAAQAABEEAABQAAv0EhggDDQEAq5BBXgEFAQGrkEFeAXoBAquQQV4B/gEDq5BBXgEEAQSrkEFeIQUMSQ=="
    ),
    (c) => c.charCodeAt(0)
  )
  const x = await read(bytes, bytes)
  if (typeof x === "string") throw Error(x)
  expect(x.preview.map((r) => r.distance)).toEqual([
    5, 122, 254, 260, 261.125, 5, 122, 254,
  ])
  expect(x.preview.every((r) => r.speed === 3.5)).toBe(true)
})
test("only offers a GPS export when no other measurements exist", async () => {
  const x = await read(
    fit(6)
      .writeMessage(20, [
        { number: 0, value: 0, size: 4, baseType: FitBaseType.Sint32 },
        { number: 1, value: 0, size: 4, baseType: FitBaseType.Sint32 },
      ])
      .close()
  )
  if (typeof x === "string") throw Error(x)
  expect(x.basic).toBeUndefined()
  expect(x.gps?.columns).toEqual(["row", "latitude", "longitude"])
})
test("stops decoding when joined records exceed the limit", async () => {
  const part = fit()
  const fields = [
    { number: 3, value: 100, size: 1, baseType: FitBaseType.Uint8 },
  ]
  for (let i = 0; i < 10001; i++) part.writeMessage(20, fields)
  const bytes = part.close()
  expect(await read(...Array<Uint8Array>(20).fill(bytes))).toBe("limit")
})
