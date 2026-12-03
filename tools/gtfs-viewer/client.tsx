import { ExpandableWorkspace } from "@workspace/ui/components/tool/expandable-workspace"
import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { FileArchive } from "@workspace/ui/icons"
import { Workspace } from "./workspace"
import type { Feed, FeedResult } from "./core/feed"
import type { Messages } from "./messages"

type Source = { revision: number; name: string; feed: Feed; sample: boolean }

export default function Client({
  messages,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const reader = useRef<Worker | null>(null)
  const revision = useRef(0)
  const [source, setSource] = useState<Source>()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>()

  useEffect(() => () => reader.current?.terminate(), [])

  function open(file: File | null) {
    reader.current?.terminate()
    setLoading(true)
    setError(undefined)
    const finish = (result: FeedResult) => {
      reader.current?.terminate()
      reader.current = null
      setLoading(false)
      if ("feed" in result) {
        setSource({
          revision: ++revision.current,
          name: file?.name ?? messages.sampleName,
          feed: result.feed,
          sample: !file,
        })
      } else {
        setError(
          result.error === "missingFiles"
            ? messages.missingFiles.replace("{files}", result.files.join(", "))
            : messages[result.error]
        )
      }
    }
    try {
      const worker = new Worker(
        new URL("./reader.worker.ts", import.meta.url),
        { type: "module" }
      )
      reader.current = worker
      worker.onmessage = (event: MessageEvent<FeedResult>) => {
        if (reader.current === worker) finish(event.data)
      }
      worker.onerror = () => {
        if (reader.current === worker) finish({ error: "invalidZip" })
      }
      worker.postMessage(file)
    } catch {
      finish({ error: "invalidZip" })
    }
  }

  return (
    <ExpandableWorkspace
      label={messages.routeMap}
      messages={messages}
      active={Boolean(source)}
    >
      <div className="grid min-w-0 gap-4">
        <FileDropPicker
          name={source?.name ?? ""}
          compactName
          accept=".zip,application/zip"
          formats=".zip"
          icon={FileArchive}
          labels={{
            chooseFile: messages.openFile,
            changeFile: messages.changeFile,
            dropHint: messages.dropTitle,
            privacy: source ? undefined : messages.dropHint,
          }}
          example={{ label: messages.sample, onClick: () => open(null) }}
          onFile={open}
        />
        {loading && (
          <p role="status" className="text-sm text-muted-foreground">
            {messages.loading}
          </p>
        )}
        {error && (
          <p
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
          >
            {error}
          </p>
        )}
        {source && (
          <Workspace
            key={source.revision}
            source={source}
            messages={messages}
            lang={lang}
          />
        )}
      </div>
    </ExpandableWorkspace>
  )
}
