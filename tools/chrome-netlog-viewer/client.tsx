import { useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/ui/empty"
import { Activity } from "@workspace/ui/icons"
import example from "./assets/example.json?raw"
import { Viewer } from "./viewer"
import type { Messages } from "./types"

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [{ file, id }, setSelection] = useState<{
    file: File | null
    id: number
  }>({ file: null, id: 0 })
  const [ready, setReady] = useState<File | null>(null)

  function choose(next: File | null) {
    setReady(null)
    setSelection((previous) => ({ file: next, id: previous.id + 1 }))
  }

  return (
    <DocumentWorkspace
      tool="chrome-netlog-viewer"
      file={file}
      onFile={choose}
      accept=".json,application/json"
      active={file !== null && ready === file}
      minHeight={560}
      lang={lang}
      messages={m}
    >
      {file ? (
        <Viewer
          key={id}
          file={file}
          lang={lang}
          onReady={setReady}
          messages={m}
        />
      ) : (
        <Empty className="min-h-80">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Activity aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>{m.privacy}</EmptyDescription>
          </EmptyHeader>
          <Button
            variant="outline"
            onClick={() =>
              choose(
                new File([example], "example-netlog.json", {
                  type: "application/json",
                })
              )
            }
          >
            {m.example}
          </Button>
        </Empty>
      )}
    </DocumentWorkspace>
  )
}
