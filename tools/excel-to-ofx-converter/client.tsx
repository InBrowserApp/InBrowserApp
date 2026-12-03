import type { Messages } from "@tool/csv-to-ofx-converter/copy"
import Workspace from "@tool/csv-to-ofx-converter/workspace"

export default function Client(props: { messages: Messages; lang: string }) {
  return (
    <Workspace
      {...props}
      variant="excel"
      read={async (file) => {
        const { readExcel } = await import("./core/excel")
        return readExcel(await file.arrayBuffer())
      }}
    />
  )
}
