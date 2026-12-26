import { ActivityCsvConverter } from "@workspace/ui/components/tool/activity-csv-converter"
import type english from "./messages/en.json"
import type { Key } from "./convert"
import { example } from "./example"
export type Messages = typeof english
export default function Client(props: { lang: string; messages: Messages }) {
  return (
    <ActivityCsvConverter<Key>
      {...props}
      extension=".fit"
      formats="FIT · 8 MiB"
      exampleFile={() =>
        new File(
          [Uint8Array.from(atob(example), (c) => c.charCodeAt(0))],
          "ride.fit"
        )
      }
      createWorker={() =>
        new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
      }
    />
  )
}
