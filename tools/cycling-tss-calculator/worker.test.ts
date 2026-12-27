import { FitEncoder, FitBaseType } from "fit-file-parser"
import { expect, test, vi } from "vitest"
import { readRide } from "./fit"
import "./worker"
function activity(power = 200, sport = 2, count = 1) {
  const encoder = new FitEncoder().writeMessage(0, [
    { number: 0, value: 4, size: 1, baseType: FitBaseType.Enum },
  ])
  for (let i = 0; i < count; i++)
    encoder.writeMessage(18, [
      { number: 5, size: 1, baseType: FitBaseType.Enum, value: sport },
      { number: 8, size: 4, baseType: FitBaseType.Uint32, value: 5400250 },
      { number: 20, size: 2, baseType: FitBaseType.Uint16, value: 170 },
      { number: 34, size: 2, baseType: FitBaseType.Uint16, value: power },
    ])
  return new File([encoder.close().slice().buffer], "ride.fit")
}
test("uses session NP instead of average power and retains milliseconds", async () => {
  const post = vi.spyOn(self, "postMessage").mockImplementation(() => {})
  await self.onmessage!(new MessageEvent("message", { data: activity() }))
  expect(post).toHaveBeenCalledWith({ watts: 200, milliseconds: 5400250 })
  post.mockRestore()
  expect(await readRide(activity(65535))).toBe("missing")
  expect(await readRide(activity(200, 1))).toBe("invalid")
  expect(await readRide(activity(200, 2, 2))).toBe("invalid")
  expect(await readRide(new File(["broken"], "bad.fit"))).toBe("invalid")
  expect(
    await readRide(new File([new ArrayBuffer(8 * 1024 * 1024 + 1)], "big.fit"))
  ).toBe("limit")
})
