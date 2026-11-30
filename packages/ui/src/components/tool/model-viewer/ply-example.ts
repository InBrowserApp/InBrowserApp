export function terrainExample() {
  const vertices: string[] = []
  for (let y = -26; y <= 26; y++) {
    for (let x = -26; x <= 26; x++) {
      if (Math.hypot(x / 28, y / 27) > 1) continue
      const main = 18 * Math.exp(-((x + 9) ** 2 + (y - 6) ** 2) / 156)
      const ridge = 13 * Math.exp(-((x - 12) ** 2 + (y + 9) ** 2) / 96)
      const z = Math.max(
        0,
        main + ridge + 1.7 * Math.sin(y * 0.39) * Math.cos(x * 0.24)
      )
      const height = Math.min(z / 19, 1)
      const red = Math.round(24 + height * 219)
      const green = Math.round(118 + height * 84)
      const blue = Math.round(150 - height * 76)
      vertices.push(`${x} ${y} ${z.toFixed(3)} ${red} ${green} ${blue}`)
    }
  }
  return [
    "ply",
    "format ascii 1.0",
    `element vertex ${vertices.length}`,
    "property float x",
    "property float y",
    "property float z",
    "property uchar red",
    "property uchar green",
    "property uchar blue",
    "end_header",
    ...vertices,
    "",
  ].join("\n")
}
