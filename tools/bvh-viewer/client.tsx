import { lazy, Suspense, useEffect, useState } from "react"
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
import { Activity } from "@workspace/ui/icons"
import example from "./wave.bvh?raw"
import type { Motion } from "./motion"
import type { Messages } from "./types"

const Player = lazy(() => import("./player"))

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [file, setFile] = useState<File | null>(null)
  const [result, setResult] = useState<{ file: File; motion?: Motion }>()
  useEffect(() => {
    if (!file) {
      setResult(undefined)
      return
    }
    if (!/\.bvh$/i.test(file.name)) {
      setResult({ file })
      return
    }
    let closed = false
    let motion: Motion | undefined
    void Promise.all([file.text(), import("./motion")])
      .then(([text, { parseMotion }]) => {
        if (closed) return
        motion = parseMotion(text)
        setResult({ file, motion })
      })
      .catch(() => {
        if (!closed) setResult({ file })
      })
    return () => {
      closed = true
      motion?.dispose()
    }
  }, [file])

  const current = result?.file === file ? result : undefined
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
      tool="bvh-viewer"
      file={file}
      onFile={setFile}
      accept=".bvh"
      active={!!current?.motion}
      lang={lang}
      messages={m}
    >
      {!file ? (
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
            onClick={() => setFile(new File([example], "wave.bvh"))}
          >
            {m.example}
          </Button>
        </Empty>
      ) : !current ? (
        loading
      ) : current.motion ? (
        <Suspense fallback={loading}>
          <Player
            key={current.motion.object.uuid}
            motion={current.motion}
            lang={lang}
            messages={m}
          />
        </Suspense>
      ) : (
        <Alert variant="destructive">
          <AlertDescription>{m.invalid}</AlertDescription>
        </Alert>
      )}
    </DocumentWorkspace>
  )
}
