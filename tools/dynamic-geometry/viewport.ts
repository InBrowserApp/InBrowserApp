export type View = { x: number; y: number; scale: number }
export type Viewport = { x: number; y: number; width: number; height: number }
export const initialView: View = { x: 0, y: 0, scale: 35 }
export const width = 800
export const height = 490
export const defaultViewport: Viewport = { x: 0, y: 0, width, height }

export function viewBounds(view: View, box: Viewport) {
  const left = view.x + (box.x - width / 2) / view.scale
  const top = view.y + (box.y - height / 2) / view.scale
  return {
    left,
    top,
    right: left + box.width / view.scale,
    bottom: top + box.height / view.scale,
  }
}
