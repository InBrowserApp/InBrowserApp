import convert from "color-convert"

const offsets = {
  analogous: [-60, -30, 0, 30, 60],
  complementary: [0, 180],
  split: [0, 150, 210],
  triadic: [0, 120, 240],
  square: [0, 90, 180, 270],
}
export type Scheme = keyof typeof offsets | "mono"
export const schemes = [...Object.keys(offsets), "mono"] as Scheme[]

function fromHSL(h: number, s: number, l: number) {
  // Stabilize half-channel ties, e.g. 270° at full saturation gives red 127.5.
  const [r, g, b] = convert.hsl.rgb.raw(h, s, l)
  const round = (channel: number) => Math.round(channel + 1e-10)
  return "#" + convert.rgb.hex(round(r), round(g), round(b))
}

export function palette(text: string, scheme: Scheme) {
  const hex = text.trim()
  if (!/^#?(?:[a-f\d]{3}|[a-f\d]{6})$/i.test(hex)) return null
  const rgb = convert.hex.rgb(hex)
  const base = "#" + convert.rgb.hex(rgb)
  const [h, s, l] = convert.rgb.hsl.raw(rgb)
  let colors: string[]
  if (scheme === "mono") {
    // Replace the nearest lightness stop so even black and white give five steps.
    colors = [10, 30, 50, 70, 90].map((light) => fromHSL(h, s, light))
    colors[Math.min(4, Math.floor(l / 20))] = base
  } else {
    colors = offsets[scheme].map((angle) =>
      angle === 0 ? base : fromHSL((h + angle + 360) % 360, s, l)
    )
  }
  const unique = [...new Set(colors)]
  return { base, colors: unique, merged: unique.length !== colors.length }
}

export function cssVariables(colors: string[]) {
  const lines = colors.map((color, i) => `  --color-${i + 1}: ${color};`)
  return [":root {", ...lines, "}"].join("\n")
}
