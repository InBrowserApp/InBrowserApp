import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react"

import { RecordList } from "./components/record-list"
import { SourcePanel } from "./components/source-panel"
import { parseJsonLines, type ParsedJsonLines } from "./core/json-lines"
import type Messages from "./messages/en.json"

const example = [
  '{"time":"09:41:02","level":"info","event":"request.started","requestId":"req-42"}',
  '{"time":"09:41:03","level":"info","event":"cache.hit","details":{"key":"catalog","ttl":300}}',
  '{"time":"09:41:04","level":"error","event":"request.failed",}',
  '{"time":"09:41:05","level":"info","event":"request.completed","status":200}',
].join("\n")

type Source = {
  text: string
  file: { name: string; records: ParsedJsonLines } | null
  revision: number
}

function JsonlViewer({
  messages,
  lang,
}: {
  messages: typeof Messages
  lang: string
}) {
  const [source, setSource] = useState<Source>({
    text: "",
    file: null,
    revision: 0,
  })
  const [fileStatus, setFileStatus] = useState<"idle" | "reading" | "error">(
    "idle"
  )
  const fileReader = useRef<Worker | null>(null)

  useEffect(() => () => fileReader.current?.terminate(), [])

  const deferredText = useDeferredValue(source.text)
  const text = source.text ? deferredText : ""
  const parsed = useMemo(() => parseJsonLines(text), [text])
  const { lines, invalid } = source.file?.records ?? parsed

  function stopReading() {
    fileReader.current?.terminate()
    fileReader.current = null
  }

  function updateText(nextText: string) {
    stopReading()
    setFileStatus("idle")
    setSource((prior) => ({
      text: nextText,
      file: null,
      revision: nextText ? prior.revision : prior.revision + 1,
    }))
  }

  function openFile(file: File) {
    stopReading()
    const reader = new Worker(new URL("./read.worker.ts", import.meta.url), {
      type: "module",
    })
    fileReader.current = reader
    setFileStatus("reading")

    function finish(records: ParsedJsonLines | null) {
      if (fileReader.current !== reader) return
      stopReading()
      if (records) {
        setSource((prior) => ({
          text: "",
          file: { name: file.name, records },
          revision: prior.revision + 1,
        }))
      }
      setFileStatus(records ? "idle" : "error")
    }

    reader.onmessage = (event: MessageEvent<ParsedJsonLines | null>) =>
      finish(event.data)
    reader.onerror = () => finish(null)
    reader.postMessage(file)
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <SourcePanel
        messages={messages}
        text={source.text}
        filename={source.file?.name}
        status={fileStatus}
        onText={updateText}
        onExample={() => updateText(example)}
        onFile={openFile}
      />
      <RecordList
        key={source.revision}
        messages={messages}
        lang={lang}
        lines={lines}
        invalid={invalid}
        emptyFile={!!source.file}
        busy={text !== source.text || fileStatus === "reading"}
      />
    </div>
  )
}

export default JsonlViewer
