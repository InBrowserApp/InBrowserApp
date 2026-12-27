export const fields = ["aperture", "shutter", "iso"] as const
export type Field = (typeof fields)[number]
export type Settings = Record<Field, number>
export const reference: Settings = { aperture: 8, shutter: 1 / 125, iso: 100 }
export const example: Settings = { aperture: 4, shutter: 1 / 500, iso: 100 }
export const options: Record<Field, number[]> = {
  aperture: [
    1, 1.1, 1.2, 1.4, 1.6, 1.8, 2, 2.2, 2.5, 2.8, 3.2, 3.5, 4, 4.5, 5, 5.6, 6.3,
    7.1, 8, 9, 10, 11, 13, 14, 16, 18, 20, 22, 25, 29, 32,
  ],
  shutter: [
    ...[
      8000, 6400, 5000, 4000, 3200, 2500, 2000, 1600, 1250, 1000, 800, 640, 500,
      400, 320, 250, 200, 160, 125, 100, 80, 60, 50, 40, 30, 25, 20, 15, 13, 10,
      8, 6, 5, 4,
    ].map((n) => 1 / n),
    0.3,
    0.4,
    0.5,
    0.6,
    0.8,
    1,
    1.3,
    1.6,
    2,
    2.5,
    3.2,
    4,
    5,
    6,
    8,
    10,
    13,
    15,
    20,
    25,
    30,
  ],
  iso: [
    50, 64, 80, 100, 125, 160, 200, 250, 320, 400, 500, 640, 800, 1000, 1250,
    1600, 2000, 2500, 3200, 4000, 5000, 6400, 8000, 10000, 12800, 16000, 20000,
    25600, 32000, 40000, 51200, 64000, 80000, 102400,
  ],
}
export function settingFormatter(lang: string) {
  const fmt = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 6,
  }).format
  return (key: Field, n: number) => {
    if (key === "aperture") return "f/" + fmt(n)
    if (key === "iso") return "ISO " + fmt(n)
    return (n <= 0.25 ? "1/" + fmt(1 / n) : fmt(n)) + " s"
  }
}
export function calculate(base: Settings, next: Settings, solve: Field) {
  const light = (base.shutter * base.iso) / base.aperture ** 2
  const value =
    solve === "aperture"
      ? Math.sqrt((next.shutter * next.iso) / light)
      : solve === "shutter"
        ? (light * next.aperture ** 2) / next.iso
        : (light * next.aperture ** 2) / next.shutter
  const list = options[solve]
  const delta = (v: number) => Math.log2(v / value)
  const nearest = list.reduce((a, b) =>
    Math.abs(delta(b)) < Math.abs(delta(a)) ? b : a
  )
  const stops = delta(nearest) * (solve === "aperture" ? -2 : 1)
  return {
    value,
    nearest,
    stops: Math.abs(stops) < 1e-10 ? 0 : stops,
    ev: Math.log2(100 / light),
    outside:
      value < list[0]! * (1 - 1e-12) || value > list.at(-1)! * (1 + 1e-12),
  }
}
