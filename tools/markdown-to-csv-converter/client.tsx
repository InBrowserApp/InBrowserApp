import { TableCsvConverter } from "@workspace/ui/components/tool/table-csv-converter"
import type english from "./messages/en.json"
export type Messages = typeof english
export default function MarkdownToCsvConverter({
  messages: m,
}: {
  messages: Messages
}) {
  const sample = `| ${m.item} | ${m.quantity} |
| --- | ---: |
| ${m.tea} | 2 |
| ${m.coffee} | 3 |`

  return (
    <TableCsvConverter
      messages={m}
      format="markdown"
      sample={sample}
      createWorker={() =>
        new Worker(new URL("./convert.worker.ts", import.meta.url), {
          type: "module",
        })
      }
    />
  )
}
