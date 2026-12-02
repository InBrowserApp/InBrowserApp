type Sensor = Readonly<{ width: number; height: number }>

export const sensors = {
  fullFrame: { width: 36, height: 24 },
  apsC: { width: 23.5, height: 15.6 },
  canonApsC: { width: 22.3, height: 14.9 },
  microFourThirds: { width: 17.3, height: 13 },
} satisfies Record<string, Sensor>
export type SensorFormat = keyof typeof sensors

export const referenceFocalLength = 12
export const longestFocalLength = 200
export const focalLengthPresets = [14, 24, 35, 50, 85, 135, 200] as const

function angle(dimension: number, focalLength: number) {
  return (2 * Math.atan(dimension / (2 * focalLength)) * 180) / Math.PI
}

export function getFraming({ width, height }: Sensor, focalLength: number) {
  const { width: referenceWidth, height: referenceHeight } = sensors.fullFrame
  const diagonal = Math.hypot(width, height)
  const scale = referenceFocalLength / focalLength
  return {
    horizontal: angle(width, focalLength),
    vertical: angle(height, focalLength),
    diagonal: angle(diagonal, focalLength),
    equivalent:
      (focalLength * Math.hypot(referenceWidth, referenceHeight)) / diagonal,
    crop: {
      width: (scale * width) / referenceWidth,
      height: (scale * height) / referenceHeight,
    },
  }
}
