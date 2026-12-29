import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { HistoryCsvResultPanel } from "@workspace/ui/components/tool/history-csv-result-panel"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Result, Source } from "./core/history"
import type english from "./messages/en.json"
export type Messages = typeof english
export default function BrowserHistoryToCsv({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [name, setName] = useState("")
  const [result, setResult] = useState<Result>()
  const button = useRef<HTMLButtonElement>(null)
  const { run, cancel } = useWorkerTask<Source, Result>(
    () =>
      new Worker(new URL("./convert.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  function open(source: Source) {
    setName("titles" in source ? "places.sqlite" : source.name)
    setResult(undefined)
    run(source, setResult, () => setResult({ error: "error" }))
  }
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <FileDropPicker
        name={name}
        labels={m}
        buttonRef={button}
        accept=""
        formats="SQLite · 100 MiB"
        onFile={open}
        example={{
          label: m.example,
          onClick: () => open({ titles: [m.sampleArticle, m.sampleBook] }),
        }}
      />
      {name && (
        <HistoryCsvResultPanel
          lang={lang}
          messages={m}
          result={result}
          filename="browser-history.csv"
          onClear={() => {
            cancel()
            setName("")
            setResult(undefined)
            button.current?.focus()
          }}
        />
      )}
    </div>
  )
}
