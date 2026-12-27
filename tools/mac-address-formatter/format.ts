import { parseMacInput } from "@workspace/mac-address"

export const formats = ["colon", "hyphen", "dotted", "plain"] as const
export type Format = (typeof formats)[number]
export const maxLength = 100000

export function render(hex: string, format: Format, lower: boolean) {
  const value = lower ? hex.toLowerCase() : hex
  if (format === "plain") return value
  if (format === "dotted") return value.match(/.{4}/g)!.join(".")
  return value.match(/.{2}/g)!.join(format === "colon" ? ":" : "-")
}

export function convert(input: string, format: Format, lower: boolean) {
  if (input.length > maxLength) return { limit: true }
  const rows: string[] = []
  const lines = input.split(/\r\n?|\n/)
  for (const [i, line] of lines.entries()) {
    const address = line.trim()
    if (!address) continue
    if (rows.length === 5000) return { limit: true }
    const mac = parseMacInput(address)
    if (mac?.bits !== 48) return { invalid: i + 1 }
    rows.push(render(mac.hex, format, lower))
  }
  return { text: rows.join("\n"), count: rows.length }
}
