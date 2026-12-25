// Celsius and fan settings by UK Gas Mark from Good Food's conversion guide.
// https://www.bbcgoodfood.com/conversion-guides
// Fahrenheit equivalents increase in 25 °F steps, including marks ¼ and ½.
// https://www.inchcalculator.com/oven-temperature-conversion/
export const settings = [
  110, 120, 140, 150, 160, 180, 190, 200, 220, 230, 240,
].map((celsius, i) => ({
  fahrenheit: 225 + i * 25,
  celsius,
  fan: celsius - 20,
  gas: i === 0 ? "¼" : i === 1 ? "½" : String(i - 1),
}))
export const scales = ["fahrenheit", "celsius", "fan", "gas"] as const
