import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { JsonTable, type TableProps } from "./json-table"
import { markdown } from "./core/markdown"

function download(table: string) {
  downloadBlob(
    new Blob([table], { type: "text/markdown;charset=utf-8" }),
    "table.md"
  )
}

export default function JsonToMarkdownTable(props: TableProps) {
  return <JsonTable {...props} format={markdown} download={download} />
}
