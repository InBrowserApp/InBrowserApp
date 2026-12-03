export type Lab = readonly [lightness: number, a: number, b: number]

const radiansPerDegree = Math.PI / 180

function cosine(degrees: number) {
  return Math.cos(degrees * radiansPerDegree)
}

function sine(degrees: number) {
  return Math.sin(degrees * radiansPerDegree)
}

function hue(a: number, b: number) {
  const degrees = Math.atan2(b, a) / radiansPerDegree
  return degrees < 0 ? degrees + 360 : degrees
}

function chromaWeight(chroma: number) {
  return 1 / Math.sqrt(1 + (25 / chroma) ** 7)
}

// CIEDE2000 with kL = kC = kH = 1. See Sharma, Wu, and Dalal (2005).
export function deltaE2000(target: Lab, measured: Lab) {
  const [l1, a1, b1] = target
  const [l2, a2, b2] = measured
  const chroma = (Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2
  const correction = 1 + (1 - chromaWeight(chroma)) / 2

  const adjustedA1 = a1 * correction
  const adjustedA2 = a2 * correction
  const chroma1 = Math.hypot(adjustedA1, b1)
  const chroma2 = Math.hypot(adjustedA2, b2)
  const hue1 = hue(adjustedA1, b1)
  const hue2 = hue(adjustedA2, b2)

  const achromatic = chroma1 === 0 || chroma2 === 0
  const hueSum = hue1 + hue2
  const separation = hue2 - hue1
  const wraps = Math.abs(separation) > 180
  let hueChange = separation
  let meanHue = hueSum / 2
  if (achromatic) {
    hueChange = 0
    meanHue = hueSum
  } else if (wraps) {
    hueChange += separation > 0 ? -360 : 360
    meanHue += hueSum < 360 ? 180 : -180
  }

  const deltaLightness = l2 - l1
  const deltaChroma = chroma2 - chroma1
  const deltaHue = 2 * Math.sqrt(chroma1 * chroma2) * sine(hueChange / 2)
  const meanChroma = (chroma1 + chroma2) / 2
  const lightnessOffset = ((l1 + l2) / 2 - 50) ** 2
  const hueAdjustment =
    1 -
    0.17 * cosine(meanHue - 30) +
    0.24 * cosine(2 * meanHue) +
    0.32 * cosine(3 * meanHue + 6) -
    0.2 * cosine(4 * meanHue - 63)
  const lightnessScale =
    1 + (0.015 * lightnessOffset) / Math.sqrt(20 + lightnessOffset)
  const chromaScale = 1 + 0.045 * meanChroma
  const hueScale = 1 + 0.015 * meanChroma * hueAdjustment
  const rotation = 30 * Math.exp(-(((meanHue - 275) / 25) ** 2))
  const rotationTerm = -2 * chromaWeight(meanChroma) * sine(2 * rotation)

  const l = deltaLightness / lightnessScale
  const c = deltaChroma / chromaScale
  const h = deltaHue / hueScale
  return Math.sqrt(l * l + c * c + h * h + rotationTerm * c * h)
}
