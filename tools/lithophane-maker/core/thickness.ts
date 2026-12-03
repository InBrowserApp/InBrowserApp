export function thicknessAt(
  brightness: number,
  minimum: number,
  maximum: number
) {
  return maximum - (maximum - minimum) * (brightness / 255)
}
