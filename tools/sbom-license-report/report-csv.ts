import { writeCsv } from "@workspace/record-csv"
import type { Report } from "./read"
import type English from "./messages/en.json"

type CsvMessages = Pick<
  typeof English,
  | "component"
  | "version"
  | "identifier"
  | "license"
  | "status"
  | "recorded"
  | "missingStatus"
>

export function makeCsv(report: Report, m: CsvMessages) {
  const columns = [m.component, m.version, m.identifier, m.license, m.status]
  const rows = [
    ...report.missing.map((item) => [
      item.name,
      item.version ?? "",
      item.identifier ?? "",
      item.missingValue ?? "",
      m.missingStatus,
    ]),
    ...report.groups.flatMap(({ license, components }) =>
      components.map((item) => [
        item.name,
        item.version ?? "",
        item.identifier ?? "",
        license,
        m.recorded,
      ])
    ),
  ]
  return "\uFEFF" + writeCsv(columns, rows, /^(?:\s*[=+\-@＝＋－＠]|[\t\r\n])/u)
}
