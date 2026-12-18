import { test, expect, vi } from "vitest"
import { slideSize, pictureBytes, writeDeck } from "./deck"
const { addImage, write } = vi.hoisted(() => ({
  addImage: vi.fn(),
  write: vi.fn(),
}))
vi.mock("pptxgenjs", () => ({
  default: class {
    defineLayout = vi.fn()
    addSlide() {
      return { addImage }
    }
    write = write
  },
}))
test("contains mixed page orientations and limits extreme sizes", () => {
  expect(slideSize("wide", 1).height).toBeCloseTo(7.5)
  expect(slideSize("match", 10)).toEqual(slideSize("match", 5))
  expect(slideSize("match", 0.1)).toEqual(slideSize("match", 0.2))
  expect(
    ["AA==", "AAA=", "AAAA"].map((s) =>
      pictureBytes("data:image/jpeg;base64," + s)
    )
  ).toEqual([1, 2, 3])
})
const jpeg = "data:image/jpeg;base64,AA=="

test("centers mixed orientations and labels every picture", async () => {
  write.mockResolvedValue(new Blob())
  const result = await writeDeck(
    [
      { data: jpeg, width: 4, height: 3 },
      { data: jpeg, width: 3, height: 4 },
    ],
    "wide",
    (i, n) => i + "/" + n
  )
  expect(result.ratio).toBeCloseTo(16 / 9)
  expect(addImage.mock.calls.map(([pic]) => pic)).toEqual([
    {
      data: jpeg,
      altText: "1/2",
      w: expect.closeTo(10, 9),
      h: expect.closeTo(7.5, 9),
      x: expect.closeTo(5 / 3),
      y: expect.closeTo(0, 9),
    },
    {
      data: jpeg,
      altText: "2/2",
      w: expect.closeTo(5.625, 9),
      h: expect.closeTo(7.5, 9),
      x: expect.closeTo((40 / 3 - 5.625) / 2),
      y: expect.closeTo(0, 9),
    },
  ])
})
