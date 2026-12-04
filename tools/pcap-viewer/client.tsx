import { useEffect, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/ui/empty"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Network } from "@workspace/ui/icons"
import example from "./assets/example.pcapng?url&inline"
import type { Capture } from "./capture"
import type { Messages } from "./types"
import { Viewer } from "./viewer"

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [selection, setSelection] = useState<{ file: File | null; id: number }>(
    { file: null, id: 0 }
  )
  const [result, setResult] = useState<{
    id: number
    capture: Capture | null
  }>()
  const { file, id } = selection
  const capture = result?.id === id ? result.capture : undefined

  function choose(next: File | null) {
    setResult(undefined)
    setSelection((previous) => ({ file: next, id: previous.id + 1 }))
  }

  useEffect(() => {
    if (!file) return
    let worker: Worker | undefined
    function stop() {
      if (!worker) return
      worker.onmessage = null
      worker.onerror = null
      worker.terminate()
    }
    function finish(capture: Capture | null) {
      stop()
      setResult({ id, capture })
    }
    try {
      worker = new Worker(new URL("./capture-worker.ts", import.meta.url), {
        type: "module",
      })
      worker.onmessage = ({ data }: MessageEvent<Capture | null>) =>
        finish(data)
      worker.onerror = () => finish(null)
      worker.postMessage(file)
    } catch {
      finish(null)
    }
    return stop
  }, [file, id])

  return (
    <DocumentWorkspace
      tool="pcap-viewer"
      file={file}
      onFile={choose}
      accept=".pcap,.pcapng,application/vnd.tcpdump.pcap"
      active={Boolean(capture)}
      minHeight={560}
      lang={lang}
      messages={m}
    >
      {!file ? (
        <Empty className="min-h-80">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Network aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>{m.privacy}</EmptyDescription>
          </EmptyHeader>
          <Button
            variant="outline"
            onClick={() => {
              const bytes = Uint8Array.from(
                atob(example.split(",")[1]!),
                (char) => char.charCodeAt(0)
              )
              choose(new File([bytes], "example.pcapng"))
            }}
          >
            {m.example}
          </Button>
        </Empty>
      ) : capture === null ? (
        <Alert variant="destructive">
          <AlertDescription>{m.invalid}</AlertDescription>
        </Alert>
      ) : capture ? (
        <Viewer key={id} capture={capture} lang={lang} messages={m} />
      ) : (
        <p
          role="status"
          className="flex items-center justify-center gap-2 p-5 text-sm"
        >
          <Spinner aria-hidden="true" />
          {m.loading}
        </p>
      )}
    </DocumentWorkspace>
  )
}
