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
import { CaseSensitive } from "@workspace/ui/icons"
import exampleUrl from "./assets/roboto-flex-latin.woff2?url"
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
  const [example, setExample] = useState<"opening" | "error">()
  const sampleRequest = useRef<AbortController | null>(null)

  useEffect(() => () => sampleRequest.current?.abort(), [])

  function selectFile(file: File | null) {
    sampleRequest.current?.abort()
    setExample(undefined)
    setReady(null)
    setSelection((previous) => ({ file, id: previous.id + 1 }))
  }

  async function openExample() {
    const request = new AbortController()
    sampleRequest.current = request
    setExample("opening")
    try {
      const response = await fetch(exampleUrl, { signal: request.signal })
      if (!response.ok) throw new Error("Could not load the example")
      const bytes = await response.blob()
      if (!request.signal.aborted)
        selectFile(new File([bytes], "RobotoFlex-Latin.woff2"))
    } catch {
      if (!request.signal.aborted) setExample("error")
    }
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
      tool="font-file-viewer"
      file={file}
      onFile={selectFile}
      accept=".ttf,.otf,.woff,.woff2,font/ttf,font/otf,font/woff,font/woff2"
      active={file !== null && file === ready}
      fitContent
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
              <CaseSensitive aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>{m.privacy}</EmptyDescription>
          </EmptyHeader>
          <Button
            variant="outline"
            disabled={example === "opening"}
            onClick={() => void openExample()}
          >
            {example === "opening" && <Spinner aria-hidden="true" />}
            {m.example}
          </Button>
          {example === "error" && (
            <Alert variant="destructive">
              <AlertDescription>{m.invalid}</AlertDescription>
            </Alert>
          )}
        </Empty>
      )}
    </DocumentWorkspace>
  )
}
