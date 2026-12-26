// PDF.js renders onto opaque white. Ignore slight tints and isolated specks.
export function hasColor(pixels: Uint8ClampedArray) {
  let hits = 0
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i]!,
      g = pixels[i + 1]!,
      b = pixels[i + 2]!
    if (Math.max(r, g, b) - Math.min(r, g, b) >= 20 && ++hits >= 12) return true
  }
  return false
}

// Page positions arrive in increasing order. Keep ASCII digits for print dialogs.
export function ranges(pages: number[]) {
  const groups: string[] = []
  for (let i = 0; i < pages.length; i++) {
    const first = pages[i]!
    while (pages[i + 1] === pages[i]! + 1) i++
    groups.push(pages[i] === first ? String(first) : first + "-" + pages[i])
  }
  return groups.join(", ")
}
