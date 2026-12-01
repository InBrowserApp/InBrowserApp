import { describe, expect, test } from "vitest"
import type { VisionType } from "./matrices"
import { simulate } from "./simulation"

const colors = [
  255, 0, 0, 255, 0, 255, 0, 128, 0, 0, 255, 1, 255, 255, 255, 0, 0, 0, 0, 255,
  202, 51, 119, 255, 24, 98, 205, 100, 3, 1, 5, 255, 39, 40, 39, 255,
]

describe("Machado color vision simulation", () => {
  test("leaves every original channel intact at 0%", () => {
    const pixels = Uint8ClampedArray.from(colors)
    simulate(pixels, "deutan", 0)
    expect([...pixels]).toEqual(colors)
  })

  test.each<[VisionType, number, number[][]]>([
    [
      "protan",
      100,
      [
        [109, 95, 0],
        [255, 229, 0],
        [0, 89, 255],
        [255, 255, 255],
        [0, 0, 0],
        [83, 94, 121],
        [15, 111, 209],
        [0, 2, 5],
        [40, 40, 39],
      ],
    ],
    [
      "deutan",
      50,
      [
        [195, 118, 0],
        [205, 229, 46],
        [0, 54, 253],
        [255, 255, 255],
        [0, 0, 0],
        [152, 105, 116],
        [0, 97, 204],
        [1, 2, 5],
        [40, 40, 39],
      ],
    ],
    [
      "deutan",
      35,
      [
        [209, 105, 0],
        [184, 235, 40],
        [0, 48, 254],
        [255, 255, 255],
        [0, 0, 0],
        [164, 96, 117],
        [0, 97, 204],
        [2, 1, 5],
        [39, 40, 39],
      ],
    ],
    [
      "tritan",
      100,
      [
        [255, 0, 15],
        [0, 247, 217],
        [0, 107, 150],
        [255, 255, 255],
        [0, 0, 0],
        [219, 28, 81],
        [0, 124, 142],
        [3, 1, 2],
        [39, 40, 40],
      ],
    ],
    [
      "tritan",
      73,
      [
        [255, 0, 0],
        [0, 253, 176],
        [0, 83, 199],
        [255, 255, 255],
        [0, 0, 0],
        [217, 26, 96],
        [0, 115, 170],
        [3, 1, 3],
        [39, 40, 39],
      ],
    ],
  ])(
    "matches reference sRGB pixels for %s at %i%% and preserves alpha",
    (type, strength, rgb) => {
      const pixels = Uint8ClampedArray.from(colors)
      simulate(pixels, type, strength)
      expect([...pixels]).toEqual(
        rgb.flatMap((value, index) => [...value, colors[index * 4 + 3]])
      )
    }
  )
})
