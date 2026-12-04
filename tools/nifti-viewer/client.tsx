import { lazy, Suspense, useEffect, useRef, useState } from "react"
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
import { ScanLine } from "@workspace/ui/icons"
import example from "./assets/mni152.nii.gz?url&no-inline"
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
  const [exampleStatus, setExampleStatus] = useState<"loading" | "error">()
  const exampleRequest = useRef<AbortController | null>(null)

  useEffect(() => () => exampleRequest.current?.abort(), [])

  function setFile(file: File | null) {
    exampleRequest.current?.abort()
    setExampleStatus(undefined)
    setReady(null)
    setSelection((previous) => ({ file, id: previous.id + 1 }))
  }

  async function openExample() {
    const controller = new AbortController()
    exampleRequest.current = controller
    setExampleStatus("loading")
    try {
      const response = await fetch(example, { signal: controller.signal })
      if (!response.ok) throw new Error("Example failed")
      const data = await response.blob()
      if (!controller.signal.aborted) setFile(new File([data], "mni152.nii.gz"))
    } catch {
      if (!controller.signal.aborted) setExampleStatus("error")
    }
  }

  return (
    <DocumentWorkspace
      tool="nifti-viewer"
      file={file}
      onFile={setFile}
      accept=".nii,.nii.gz,application/gzip"
      active={file !== null && file === ready}
      minHeight={540}
      lang={lang}
      messages={m}
    >
      {file ? (
        <Suspense
          fallback={
            <p
              role="status"
              className="flex items-center justify-center gap-2 p-5 text-sm"
            >
              <Spinner aria-hidden="true" />
              {m.loading}
            </p>
          }
        >
          <Viewer
            key={id}
            file={file}
            lang={lang}
            messages={m}
            onReady={setReady}
          />
        </Suspense>
      ) : (
        <Empty className="min-h-80">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <ScanLine aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>{m.privacy}</EmptyDescription>
          </EmptyHeader>
          <Button
            variant="outline"
            onClick={openExample}
            disabled={exampleStatus === "loading"}
          >
            {exampleStatus === "loading" && <Spinner aria-hidden="true" />}
            {m.example}
          </Button>
          {exampleStatus === "error" && (
            <Alert variant="destructive">
              <AlertDescription>{m.exampleError}</AlertDescription>
            </Alert>
          )}
        </Empty>
      )}
    </DocumentWorkspace>
  )
}
