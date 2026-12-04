export function getDesignKind(text: string): "board" | "schematic" {
  const header = /^\s*\(kicad_(pcb|sch)\s+\(version\s+(\d+)\)/.exec(text)
  if (!header || Number(header[2]) < 20211014 || !isComplete(text)) {
    throw new Error("Expected a complete KiCad board or schematic")
  }
  return header[1] === "pcb" ? "board" : "schematic"
}

function isComplete(text: string) {
  let depth = 0
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (quoted) {
      if (char === "\\") i++
      else if (char === '"') quoted = false
    } else if (char === '"') {
      quoted = true
    } else if (char === "(") {
      depth++
    } else if (char === ")" && --depth === 0) {
      return text.slice(i + 1).trim() === ""
    }
  }
  return false
}
