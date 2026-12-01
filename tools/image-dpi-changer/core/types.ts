export type Density = { x: number; y: number }

export type ImageDetails = {
  type: "image/jpeg" | "image/png"
  width: number
  height: number
  density?: Density
}

export function orientedDetails(
  type: ImageDetails["type"],
  width: number,
  height: number,
  density?: Density,
  orientation = 1
): ImageDetails {
  if (orientation < 5 || orientation > 8)
    return { type, width, height, density }
  return {
    type,
    width: height,
    height: width,
    density: density && { x: density.y, y: density.x },
  }
}
