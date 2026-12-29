import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { HistoryCsvResultPanel } from "@workspace/ui/components/tool/history-csv-result-panel"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Result } from "./core/history"
import type english from "./messages/en.json"
export type Messages = typeof english
export default function ChromeHistoryToCsv({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [name, setName] = useState("")
  const [result, setResult] = useState<Result>()
  const button = useRef<HTMLButtonElement>(null)
  const { run, cancel } = useWorkerTask<File, Result>(
    () =>
      new Worker(new URL("./convert.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  function open(file: File) {
    setName(file.name)
    setResult(undefined)
    run(file, setResult, () => setResult({ error: "error" }))
  }
  function sample() {
    open(
      new File(
        [
          JSON.stringify({
            "Browser History": [
              {
                title: m.sampleArticle,
                url: "https://maps.example.org/parks",
                time_usec: 1704067200123456,
                page_transition: "LINK",
              },
              {
                title: m.sampleBook,
                url: "https://library.example.org/",
                time_usec: 1704063600000000,
                page_transition: "TYPED",
              },
            ],
          }),
        ],
        "History.json"
      )
    )
  }
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <FileDropPicker
        name={name}
        labels={m}
        buttonRef={button}
        accept=".json,application/json"
        formats="JSON · UTF-8 · 50 MiB"
        onFile={open}
        example={{ label: m.example, onClick: sample }}
      />
      {name && (
        <HistoryCsvResultPanel
          lang={lang}
          messages={m}
          result={result}
          filename="chrome-history.csv"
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
