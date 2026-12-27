// Portrait dimensions in mm. ISO and JIS tables:
// https://www.cl.cam.ac.uk/~mgk25/iso-paper.html
// US sizes use the original inch definitions at exactly 25.4 mm per inch.
export const sizes = {
  A0: [841, 1189],
  A1: [594, 841],
  A2: [420, 594],
  A3: [297, 420],
  A4: [210, 297],
  A5: [148, 210],
  A6: [105, 148],
  A7: [74, 105],
  A8: [52, 74],
  A9: [37, 52],
  A10: [26, 37],
  "US Letter": [215.9, 279.4],
  "US Legal": [215.9, 355.6],
  Tabloid: [279.4, 431.8],
  "Half Letter": [139.7, 215.9],
  "ISO B0": [1000, 1414],
  "ISO B1": [707, 1000],
  "ISO B2": [500, 707],
  "ISO B3": [353, 500],
  "ISO B4": [250, 353],
  "ISO B5": [176, 250],
  "ISO B6": [125, 176],
  "ISO B7": [88, 125],
  "ISO B8": [62, 88],
  "ISO B9": [44, 62],
  "ISO B10": [31, 44],
  "JIS B3": [364, 515],
  "JIS B4": [257, 364],
  "JIS B5": [182, 257],
} as const

export type Paper = keyof typeof sizes
export type Dimensions = readonly [number, number]
export function fit(original: Dimensions, target: Dimensions) {
  // Divide integer tenths of a millimeter before rounding down to 0.01%.
  const limit = (side: number, available: number) =>
    Math.floor((Math.round(available * 10) * 10000) / Math.round(side * 10))
  const scale = Math.min(
    limit(original[0], target[0]),
    limit(original[1], target[1])
  )
  // Multiply before dividing so ties such as 249.585 mm round correctly for display.
  const resize = (side: number) => (Math.round(side * 10) * scale) / 100000
  const scaled: Dimensions = [resize(original[0]), resize(original[1])]
  return { factor: scale / 10000, scaled }
}
