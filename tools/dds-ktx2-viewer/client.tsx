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
import { ImageIcon } from "@workspace/ui/icons"
import example from "./example.dds?url&inline"
import type { Messages } from "./types"

const Preview = lazy(() => import("./preview"))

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

  function openExample() {
    const bytes = Uint8Array.from(atob(example.split(",")[1]!), (char) =>
      char.charCodeAt(0)
    )
    setFile(new File([bytes], "jellyfish.dds"))
  }

  const loading = (
    <p
      role="status"
      className="flex items-center justify-center gap-2 p-6 text-sm"
    >
      <Spinner aria-hidden="true" />
      {m.loading}
    </p>
  )

  return (
    <DocumentWorkspace
      tool="dds-ktx2-viewer"
      file={file}
      onFile={setFile}
      accept=".dds,.ktx2"
      active={file !== null && file === ready}
      lang={lang}
      messages={m}
    >
      {file ? (
        <Suspense fallback={loading}>
          <Preview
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
              <ImageIcon aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>{m.privacy}</EmptyDescription>
          </EmptyHeader>
          <Button variant="outline" onClick={openExample}>
            {m.example}
          </Button>
        </Empty>
      )}
    </DocumentWorkspace>
  )
}
