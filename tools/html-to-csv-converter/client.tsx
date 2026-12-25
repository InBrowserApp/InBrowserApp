import { TableCsvConverter } from "@workspace/ui/components/tool/table-csv-converter"
import type english from "./messages/en.json"
export type Messages = typeof english
export default function HtmlToCsvConverter({
  messages: m,
}: {
  messages: Messages
}) {
  const sample = `<table>
  <tr><th>${m.item}</th><th>${m.quantity}</th></tr>
  <tr><td>${m.tea}</td><td>2</td></tr>
  <tr><td>${m.coffee}</td><td>3</td></tr>
</table>`

  return (
    <TableCsvConverter<"emptyTable" | "overlap">
      messages={m}
      format="html"
      sample={sample}
      createWorker={() =>
        new Worker(new URL("./convert.worker.ts", import.meta.url), {
          type: "module",
        })
      }
    />
  )
}
