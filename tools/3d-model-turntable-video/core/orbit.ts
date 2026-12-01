export const frameRate = 30
export const verticalFov = 34

export function cameraDistance(aspect: number) {
  const vertical = (verticalFov / 2) * (Math.PI / 180)
  const horizontal = Math.atan(Math.tan(vertical) * aspect)
  return 1.14 / Math.sin(Math.min(vertical, horizontal))
}

export function orbitPosition(
  turn: number,
  elevation: number,
  distance: number
): [number, number, number] {
  const pitch = elevation * (Math.PI / 180)
  const azimuth = turn * 2 * Math.PI + Math.PI / 4
  const horizontal = distance * Math.cos(pitch)
  return [
    horizontal * Math.sin(azimuth),
    distance * Math.sin(pitch),
    horizontal * Math.cos(azimuth),
  ]
}

export function frameTime(index: number, seconds: number) {
  return {
    timestamp: index / frameRate,
    turn: index / (seconds * frameRate),
  }
}
