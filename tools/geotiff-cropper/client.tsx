import { useEffect, useRef, useState } from "react"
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
import { Crop, Folder } from "@workspace/ui/icons"
import { CropPanel } from "./crop-panel"
import type { Reply } from "./inspect.worker"
import type English from "./messages/en.json"

export type Messages = typeof English

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [source, setSource] = useState<File | "example" | null>(null)
  const worker = useRef<Worker>(null)
  const [reply, setReply] = useState<Reply>()
  const inspection = reply && typeof reply !== "string" ? reply : undefined
  const file = source === "example" ? inspection?.file : source

  useEffect(
    () => () => {
      worker.current?.terminate()
      worker.current = null
    },
    []
  )

  function open(next: File | "example" | null) {
    worker.current?.terminate()
    worker.current = null
    setReply(undefined)
    setSource(next)
    if (!next) return
    const task = new Worker(new URL("./inspect.worker.ts", import.meta.url), {
      type: "module",
    })
    worker.current = task
    function finish(data: Reply) {
      if (worker.current !== task) return
      task.terminate()
      worker.current = null
      setReply(data)
    }
    task.onmessage = ({ data }: MessageEvent<Reply>) => finish(data)
    task.onerror = (event) => {
      event.preventDefault()
      finish("invalid")
    }
    task.postMessage(next)
  }

  return (
    <DocumentWorkspace
      tool="geotiff-cropper"
      file={file ?? null}
      onFile={open}
      accept=".tif,.tiff,image/tiff"
      active={Boolean(inspection)}
      fitContent
      lang={lang}
      messages={m}
      renderEmpty={(chooseFile) => (
        <Empty className="min-h-72">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Crop aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>
              {m.formats} {m.privacy}
            </EmptyDescription>
          </EmptyHeader>
          <div className="flex flex-wrap justify-center gap-2">
            <Button data-file-open onClick={chooseFile}>
              <Folder aria-hidden="true" />
              {m.open}
            </Button>
            <Button
              variant="outline"
              disabled={source === "example" && !reply}
              onClick={() => open("example")}
            >
              {m.example}
            </Button>
          </div>
        </Empty>
      )}
    >
      {source && !reply && (
        <p
          role="status"
          className="flex items-center gap-2 p-3 text-sm text-muted-foreground"
        >
          <Spinner aria-hidden="true" />
          {m.reading}
        </p>
      )}
      {typeof reply === "string" && (
        <Alert role="alert" variant="destructive" className="m-3 w-auto">
          <AlertDescription>{m[reply]}</AlertDescription>
        </Alert>
      )}
      {inspection && (
        <CropPanel inspection={inspection} messages={m} lang={lang} />
      )}
    </DocumentWorkspace>
  )
}
