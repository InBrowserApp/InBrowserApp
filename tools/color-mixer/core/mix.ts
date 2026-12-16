import convert from "color-convert"

export function parseHex(text: string) {
  const digits = text.trim()
  if (!/^#?(?:[a-f\d]{3}|[a-f\d]{6})$/i.test(digits)) return null
  const rgb = convert.hex.rgb(digits)
  return { rgb, hex: "#" + convert.rgb.hex(rgb) }
}

type Color = NonNullable<ReturnType<typeof parseHex>>

// CSS Color 4 transfer functions for opaque, in-gamut sRGB.
function decode(byte: number) {
  const v = byte / 255
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
}
function encode(v: number) {
  return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)
}

export function mix(
  first: Color,
  second: Color,
  percent: number,
  linear: boolean
) {
  function channel(i: 0 | 1 | 2) {
    const a = first.rgb[i],
      b = second.rgb[i]
    const blend = (x: number, y: number) =>
      (x * (100 - percent) + y * percent) / 100
    // Bytes 0–10 already lie on the linear segment. Avoid round-trip drift at half steps.
    const value =
      linear && (a > 10 || b > 10)
        ? encode(blend(decode(a), decode(b)))
        : blend(a, b)
    return Math.round(value)
  }
  const rgb: [number, number, number] = [channel(0), channel(1), channel(2)]
  return {
    HEX: "#" + convert.rgb.hex(rgb),
    RGB: "rgb(" + rgb.join(", ") + ")",
    CSS: `color-mix(in ${linear ? "srgb-linear" : "srgb"}, ${first.hex} ${100 - percent}%, ${second.hex} ${percent}%)`,
  }
}
