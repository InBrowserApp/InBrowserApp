export type Layer = {
  x: number
  y: number
  blur: number
  opacity: number
  color: string
}
export const soft: Layer = {
  x: 0,
  y: 3,
  blur: 6,
  opacity: 30,
  color: "#000000",
}
export const presets = {
  soft: { foreground: "#23304c", background: "#f1f5f9", layers: [soft] },
  glow: {
    foreground: "#ffffff",
    background: "#120d2e",
    layers: [
      { x: 0, y: 0, blur: 5, opacity: 95, color: "#e9d5ff" },
      { x: 0, y: 0, blur: 16, opacity: 95, color: "#c026ff" },
      { x: 0, y: 0, blur: 32, opacity: 90, color: "#7c3aed" },
    ],
  },
  stacked: {
    foreground: "#172554",
    background: "#fffbeb",
    layers: [
      { x: 2, y: 2, blur: 0, opacity: 100, color: "#fbbf24" },
      { x: 4, y: 4, blur: 0, opacity: 100, color: "#f97316" },
      { x: 6, y: 6, blur: 0, opacity: 100, color: "#f43f5e" },
    ],
  },
}

export function shadowValue(layers: Layer[]) {
  return layers
    .map(({ x, y, blur, color, opacity }) => {
      const rgb = [1, 3, 5]
        .map((i) => Number.parseInt(color.slice(i, i + 2), 16))
        .join(" ")
      return `${x}px ${y}px ${blur}px rgb(${rgb} / ${opacity}%)`
    })
    .join(",\n  ")
}
