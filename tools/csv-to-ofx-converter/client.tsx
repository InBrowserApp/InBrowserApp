import type { Messages } from "./copy"
import Workspace from "./workspace"

export default function Client(props: { messages: Messages; lang: string }) {
  return (
    <Workspace
      {...props}
      variant="csv"
      read={async (file) => {
        const { readCsv } = await import("./core/csv")
        return readCsv(await file.arrayBuffer(), props.lang)
      }}
    />
  )
}
