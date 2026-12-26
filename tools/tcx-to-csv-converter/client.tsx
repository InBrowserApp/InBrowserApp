import { ActivityCsvConverter } from "@workspace/ui/components/tool/activity-csv-converter"
import type english from "./messages/en.json"
import type { Key } from "./convert"
import { example } from "./example"
export type Messages = typeof english
export default function Client(props: { lang: string; messages: Messages }) {
  return (
    <ActivityCsvConverter<Key>
      {...props}
      extension=".tcx"
      formats="TCX · 32 MiB"
      exampleFile={() => new File([example], "ride.tcx")}
      createWorker={() =>
        new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
      }
    />
  )
}
