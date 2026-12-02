export const sensors = {
  fullFrame: { width: 36, circleOfConfusion: 0.03 },
  apsC: { width: 23.5, circleOfConfusion: 0.02 },
  canonApsC: { width: 22.3, circleOfConfusion: 0.019 },
  microFourThirds: { width: 17.3, circleOfConfusion: 0.015 },
}

export type SensorFormat = keyof typeof sensors

export type LensSettings = Readonly<{
  aperture: number
  focalLength: number
  focusDistance: number
  format: SensorFormat
}>

const mmPerMeter = 1000

export function measureDepth(settings: LensSettings) {
  const { aperture, focalLength, focusDistance, format } = settings
  const focus = focusDistance * mmPerMeter
  const hyperfocalOffset =
    focalLength ** 2 / (aperture * sensors[format].circleOfConfusion)
  const hyperfocal = hyperfocalOffset + focalLength
  const near =
    (focus * hyperfocalOffset) /
    (hyperfocalOffset + focus - focalLength) /
    mmPerMeter
  const far =
    focus >= hyperfocal
      ? Number.POSITIVE_INFINITY
      : (focus * hyperfocalOffset) / (hyperfocal - focus) / mmPerMeter

  return { near, far, total: far - near, hyperfocal: hyperfocal / mmPerMeter }
}

export function blurDiameter(settings: LensSettings, targetDistance: number) {
  const { aperture, focalLength, focusDistance } = settings
  const focus = focusDistance * mmPerMeter
  const target = targetDistance * mmPerMeter
  return (
    (focalLength ** 2 * Math.abs(target - focus)) /
    (aperture * target * (focus - focalLength))
  )
}
