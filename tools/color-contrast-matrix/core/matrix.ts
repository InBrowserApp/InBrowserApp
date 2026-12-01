import { colorLuminance, luminanceContrast } from "@workspace/color-contrast"
import { writeCsv } from "@workspace/record-csv"

const paletteLimit = 32
const examplePalette = "#FFFFFF\n#172438\n#DAF0E6\n#2D6A4F\n#E79A26"

interface Palette {
  readonly colors: string[]
  readonly invalid: boolean
  readonly overLimit: boolean
}

function readHex(value: string): string | null {
  if (!/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)) return null

  const rgb = value.slice(1).toUpperCase()
  return rgb.length === 3 ? `#${rgb.replace(/./g, "$&$&")}` : `#${rgb}`
}

function readPalette(value: string): Palette {
  const colors = new Set<string>()
  let invalid = false

  for (const token of value.trim().split(/[\s,;，；、]+/u)) {
    if (!token) continue
    const hex = readHex(token)
    if (hex) colors.add(hex)
    else invalid = true
  }

  return { colors: [...colors], invalid, overLimit: colors.size > paletteLimit }
}

function contrastMatrix(colors: readonly string[]) {
  const luminances = colors.map((color) =>
    colorLuminance({
      r: Number.parseInt(color.slice(1, 3), 16),
      g: Number.parseInt(color.slice(3, 5), 16),
      b: Number.parseInt(color.slice(5, 7), 16),
    })
  )
  return luminances.map((text) =>
    luminances.map((background) => luminanceContrast(text, background))
  )
}

function displayedRatio(ratio: number) {
  return Math.floor(ratio * 100) / 100
}

function matrixCsv(
  label: string,
  colors: readonly string[],
  ratios: readonly number[][]
) {
  return writeCsv(
    [label, ...colors],
    colors.map((color, index) => [color, ...ratios[index]!])
  )
}

export {
  contrastMatrix,
  displayedRatio,
  examplePalette,
  matrixCsv,
  readPalette,
}
