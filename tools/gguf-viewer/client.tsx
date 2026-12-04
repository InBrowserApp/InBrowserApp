import { useEffect, useRef, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Layers, Upload } from "@workspace/ui/icons"
import { HeaderDetails } from "./details"
import type English from "./messages/en.json"
import type { HeaderResponse } from "./read.worker"

type Messages = typeof English

export default function GgufViewer({
  messages: m,
  language,
}: {
  messages: Messages
  language: string
}) {
  const [input, setInput] = useState<{ file: File; id: number } | null>(null)
  const [exampleError, setExampleError] = useState(false)
  const sequence = useRef(0)

  function open(file: File | null) {
    const id = ++sequence.current
    setExampleError(false)
    setInput(file ? { file, id } : null)
  }

  async function openExample() {
    const id = ++sequence.current
    setExampleError(false)
    try {
      const { default: url } = await import("./assets/tiny-example.gguf?url")
      const response = await fetch(url)
      if (!response.ok) throw new Error("Could not open example")
      const blob = await response.blob()
      if (sequence.current === id) open(new File([blob], "tiny-example.gguf"))
    } catch {
      if (sequence.current === id) setExampleError(true)
    }
  }

  return (
    <DocumentWorkspace
      tool="gguf-viewer"
      file={input?.file ?? null}
      onFile={open}
      accept=".gguf"
      active={Boolean(input)}
      fitContent
      lang={language}
      messages={m}
      renderEmpty={(chooseFile) => (
        <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
          <Layers className="size-8 text-muted-foreground" aria-hidden="true" />
          <p className="text-sm text-muted-foreground">{m.dropHint}</p>
          <div className="mt-1 flex flex-wrap justify-center gap-2">
            <Button data-file-open className="min-h-11" onClick={chooseFile}>
              <Upload data-icon="inline-start" aria-hidden="true" />
              {m.open}
            </Button>
            <Button
              variant="outline"
              className="min-h-11"
              onClick={() => void openExample()}
            >
              {m.example}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">{m.privacy}</p>
        </div>
      )}
    >
      {exampleError && (
        <p role="alert" className="p-4 text-sm text-destructive">
          {m.invalid}
        </p>
      )}
      {input && (
        <HeaderReader
          key={input.id}
          file={input.file}
          messages={m}
          language={language}
        />
      )}
    </DocumentWorkspace>
  )
}

function HeaderReader({
  file,
  messages: m,
  language,
}: {
  file: File
  messages: Messages
  language: string
}) {
  const [header, setHeader] = useState<HeaderResponse>()

  useEffect(() => {
    const worker = new Worker(new URL("./read.worker.ts", import.meta.url), {
      type: "module",
    })
    function finish(value: HeaderResponse) {
      worker.terminate()
      setHeader(value)
    }
    worker.onmessage = ({ data }: MessageEvent<HeaderResponse>) => finish(data)
    worker.onerror = (event) => {
      event.preventDefault()
      finish(null)
    }
    worker.postMessage(file)
    return () => worker.terminate()
  }, [file])

  if (header === null) {
    return (
      <p role="alert" className="p-4 text-sm text-destructive">
        {m.invalid}
      </p>
    )
  }
  if (!header) {
    return (
      <p
        role="status"
        className="flex items-center gap-2 p-4 text-sm text-muted-foreground"
      >
        <Spinner aria-hidden="true" />
        {m.loading}
      </p>
    )
  }
  return <HeaderDetails header={header} messages={m} language={language} />
}
