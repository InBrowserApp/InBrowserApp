export function terrainExample() {
  const vertices: string[] = []
  for (let z = -26; z <= 26; z++) {
    for (let x = -26; x <= 26; x++) {
      if (Math.hypot(x / 28, z / 27) > 1) continue
      const main = 18 * Math.exp(-((x + 9) ** 2 + (z + 6) ** 2) / 156)
      const ridge = 13 * Math.exp(-((x - 12) ** 2 + (z - 9) ** 2) / 96)
      const y = Math.max(
        0,
        main + ridge - 1.7 * Math.sin(z * 0.39) * Math.cos(x * 0.24)
      )
      const height = Math.min(y / 19, 1)
      const red = Math.round(24 + height * 219)
      const green = Math.round(118 + height * 84)
      const blue = Math.round(150 - height * 76)
      vertices.push(`${x} ${y.toFixed(3)} ${z} ${red} ${green} ${blue}`)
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
