import { serializeCsvRow } from "@workspace/record-csv/table"

import { convertMacToIpv6LinkLocal } from "./mac-to-ipv6-link-local"

export type BatchRow = Readonly<{
  line: number
  mac: string
  ipv6: string | null
}>

export function convertMacBatch(input: string, networkInterface: string) {
  const rows: BatchRow[] = []
  for (const [index, value] of input.split(/\r\n?|\n/).entries()) {
    const mac = value.trim()
    if (!mac) continue
    const result = convertMacToIpv6LinkLocal(mac, networkInterface)
    rows.push({
      line: index + 1,
      mac,
      ipv6: result.status === "success" ? result.ipv6 : null,
    })
  }
  return rows
}

export function serializeMacBatch(rows: readonly BatchRow[]) {
  const lines = ["line,mac_address,ipv6_link_local"]
  for (const { line, mac, ipv6 } of rows) {
    if (ipv6 !== null)
      lines.push(serializeCsvRow([String(line), mac, ipv6], ","))
  }
  return lines.length === 1 ? "" : `${lines.join("\r\n")}\r\n`
}
