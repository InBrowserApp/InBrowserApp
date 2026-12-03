import type { Panel } from "./figure"

export function examplePanels(names: string[]): Panel[] {
  const width = 420
  const height = 300
  const exampleColors = [
    ["#1b263b", "#7ddad7"],
    ["#261d41", "#c4acee"],
    ["#203525", "#9dd599"],
  ] as const

  return exampleColors.map(([background, foreground], index) => {
    const canvas = document.createElement("canvas")
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext("2d")!
    context.fillStyle = background
    context.fillRect(0, 0, width, height)
    context.fillStyle = foreground
    context.strokeStyle = foreground
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 8; col++) {
        const shift = Math.sin(row * 7 + col * 5 + index * 3)
        const x = col * 53 + 25 + shift * 10
        const y = row * 48 + 30 - shift * 13
        context.beginPath()
        context.ellipse(
          x,
          y,
          15 + shift * 5,
          9 + shift * 3,
          shift * Math.PI,
          0,
          Math.PI * 2
        )
        context.globalAlpha = 0.31 + (shift + 1) / 6
        context.fill()
        context.globalAlpha = 0.45
        context.stroke()
      }
    }
    return {
      id: index + 1,
      name: names[index]!,
      src: canvas.toDataURL("image/png"),
      width,
      height,
      calibration: {
        enabled: true,
        pixels: "120",
        distance: "30",
        unit: "µm",
        length: "10",
      },
    }
  })
}
