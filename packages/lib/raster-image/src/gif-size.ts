export type Size = { width: number; height: number }
export type Source = Size & { count: number }
export type Rectangle = Size & { x: number; y: number }
export function tooLarge({ width, height }: Size, count: number) {
  return width > 4096 || height > 4096 || width * height * count > 100_000_000
}
