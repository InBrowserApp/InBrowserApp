const outline = [
  [0, 6],
  [6, 0],
  [28, 0],
  [34, 6],
  [34, 22],
  [28, 28],
  [6, 28],
  [0, 22],
  [0, 6],
] as const

export function createExample(): File {
  const lines = [";FLAVOR:Marlin", "G21", "G90", "M83"]
  for (let layer = 0; layer < 45; layer++) {
    const z = ((layer + 1) * 0.24).toFixed(2)
    const inset = layer < 15 ? 0 : layer < 30 ? 3 : 6
    lines.push(`;LAYER:${layer}`, `G0 Z${z}`, ";TYPE:WALL-OUTER")
    for (const offset of [inset, inset + 1.1, inset + 3.3]) {
      outline.forEach(([x, y], index) => {
        const pointX = (80 + x + ((17 - x) * offset) / 17).toFixed(2)
        const pointY = (85 + y + ((14 - y) * offset) / 14).toFixed(2)
        const point = `X${pointX} Y${pointY}`
        lines.push(
          index === 0 ? `G0 ${point} F4500` : `G1 ${point} E0.42 F1500`
        )
      })
    }
    if (layer < 4) {
      lines.push(";TYPE:FILL")
      for (let y = 91; y < 108; y += 2) {
        lines.push(`G0 X87 Y${y}`, `G1 X107 Y${y} E0.45`)
      }
    }
  }
  return new File([lines.join("\n") + "\n"], "stepped-print.gcode", {
    type: "text/plain",
  })
}
