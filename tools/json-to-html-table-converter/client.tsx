import {
  JsonTable,
  type TableProps,
} from "@tool/json-to-markdown-table-converter/json-table"
import {
  defaults,
  documentHtml,
  format,
} from "@tool/csv-to-html-table-converter/html"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

function html(header: string[], rows: string[][]) {
  return format([header, ...rows], defaults)
}

function download(table: string, lang: string) {
  const page = documentHtml(table, "JSON", lang)
  downloadBlob(
    new Blob([page], { type: "text/html;charset=utf-8" }),
    "table.html"
  )
}

export default function JsonToHtmlTable(props: TableProps) {
  return <JsonTable {...props} format={html} download={download} />
}
