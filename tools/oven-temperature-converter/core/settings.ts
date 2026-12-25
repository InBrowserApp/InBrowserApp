// Conventional and fan settings from https://www.bbcgoodfood.com/conversion-guides
// Fahrenheit by Gas Mark from https://www.inchcalculator.com/oven-temperature-conversion/
export const settings = [
  { fahrenheit: 225, celsius: 110, gas: "¼" },
  { fahrenheit: 250, celsius: 120, gas: "½" },
  { fahrenheit: 275, celsius: 140, gas: "1" },
  { fahrenheit: 300, celsius: 150, gas: "2" },
  { fahrenheit: 325, celsius: 160, gas: "3" },
  { fahrenheit: 350, celsius: 180, gas: "4" },
  { fahrenheit: 375, celsius: 190, gas: "5" },
  { fahrenheit: 400, celsius: 200, gas: "6" },
  { fahrenheit: 425, celsius: 220, gas: "7" },
  { fahrenheit: 450, celsius: 230, gas: "8" },
  { fahrenheit: 475, celsius: 240, gas: "9" },
].map((row) => ({ ...row, fan: row.celsius - 20 }))

export const scales = ["fahrenheit", "celsius", "fan", "gas"] as const
