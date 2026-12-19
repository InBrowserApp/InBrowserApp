export const standard = [
  0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360,
]

const exact: Record<number, [string, string, string | null]> = {
  0: ["1", "0", "0"],
  30: ["√3/2", "1/2", "√3/3"],
  45: ["√2/2", "√2/2", "1"],
  60: ["1/2", "√3/2", "√3"],
  90: ["0", "1", null],
}

function radians(degrees: number) {
  if (!degrees) return "0"
  let a = degrees,
    b = 180
  while (b) [a, b] = [b, a % b]
  const n = degrees / a,
    d = 180 / a
  return (n === 1 ? "" : n) + "π" + (d === 1 ? "" : "/" + d)
}
export function position(degrees: number) {
  const angle = (degrees * Math.PI) / 180
  return {
    x: degrees % 180 === 90 ? 0 : Math.cos(angle),
    y: degrees % 180 === 0 ? 0 : Math.sin(angle),
  }
}
export function values(degrees: number, format: (n: number) => string) {
  const { x, y } = position(degrees)
  const reference = Math.min(degrees % 180, 180 - (degrees % 180))
  const known = exact[reference]
  function signed(value: number, text?: string | null) {
    return text ? (value < 0 ? "−" : "") + text : format(value)
  }
  return {
    degrees: degrees + "°",
    radians: radians(degrees),
    cos: signed(x, known?.[0]),
    sin: signed(y, known?.[1]),
    tan: x === 0 ? null : signed(y / x, known?.[2]),
  }
}

export function angleAt(x: number, y: number) {
  const distance = Math.hypot(x, y)
  if (distance < 12) return null
  const degrees = (Math.atan2(y, x) * 180) / Math.PI
  const angle = Math.round(degrees < 0 ? degrees + 360 : degrees)
  // Labels outside the circumference select the nearest marked angle.
  if (distance > 158)
    return standard.reduce((a, b) =>
      Math.abs(a - angle) < Math.abs(b - angle) ? a : b
    )
  return angle
}
