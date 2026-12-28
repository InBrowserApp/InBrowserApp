import {
  readDimensions,
  pi,
  type Shape,
  type Round,
  type Dimensions,
} from "@workspace/solid-dimensions"
export const units = {
  "cm³": 1,
  "m³": 1000000,
  L: 1000,
  "in³": 16.387064,
  "ft³": 28316.846592,
  "yd³": 764554.857984,
  us: 3785.411784,
  imperial: 4546.09,
}
export const formulas = {
  box: "l × w × h",
  cube: "a³",
  cylinder: "πr²h",
  sphere: "4πr³ / 3",
  cone: "πr²h / 3",
  pyramid: "a²h / 3",
}
export function calculate(
  shape: Shape,
  round: Round,
  input: Dimensions,
  lang: string
) {
  const { fields, errors, values } = readDimensions(shape, round, input, lang)
  if (!values) return { fields, errors }
  const { length, width, side, height, diameter, radius } = values
  function volume() {
    switch (shape) {
      case "box":
        return length!.times(width!).times(height!)
      case "cube":
        return side!.pow(3)
      case "pyramid":
        return side!.pow(2).times(height!).div(3)
      default: {
        const r = radius ?? diameter!.div(2)
        if (shape === "sphere") return pi.times(r.pow(3)).times(4).div(3)
        const cylinder = pi.times(r.pow(2)).times(height!)
        return shape === "cone" ? cylinder.div(3) : cylinder
      }
    }
  }
  return { fields, errors, volume: volume() }
}
