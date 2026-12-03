import { lazy, Suspense, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/ui/empty"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Table2 } from "@workspace/ui/icons"
import example from "./station-readings.feather?url&inline"
import type { Messages } from "./types"

const Viewer = lazy(() => import("./viewer"))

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

  function setFile(file: File | null) {
    setReady(null)
    setSelection((previous) => ({ file, id: previous.id + 1 }))
  }

  const loading = (
    <p
      role="status"
      className="flex items-center justify-center gap-2 p-5 text-sm"
    >
      <Spinner aria-hidden="true" />
      {m.loading}
    </p>
  )

  return (
    <DocumentWorkspace
      tool="arrow-ipc-viewer"
      file={file}
      onFile={setFile}
      accept=".arrow,.arrows,.feather,.ipc,application/vnd.apache.arrow.file,application/vnd.apache.arrow.stream"
      active={file !== null && file === ready}
      lang={lang}
      messages={m}
    >
      {file ? (
        <Suspense fallback={loading}>
          <Viewer
            key={id}
            file={file}
            lang={lang}
            messages={m}
            loading={loading}
            onReady={setReady}
          />
        </Suspense>
      ) : (
        <Empty className="min-h-80">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Table2 aria-hidden="true" />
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
              setFile(new File([bytes], "station-readings.feather"))
            }}
          >
            {m.example}
          </Button>
        </Empty>
      )}
    </DocumentWorkspace>
  )
}
