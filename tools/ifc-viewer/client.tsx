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
import { Building2, Folder } from "@workspace/ui/icons"
import exampleUrl from "./garden-studio.ifc?url"
import type Messages from "./messages/en.json"
import type { Model, WorkerRequest, WorkerResponse } from "./types"
import type { Selection } from "./model-panel"

const ModelPanel = lazy(() => import("./model-panel"))
type Copy = typeof Messages

function Loading({ label }: { label: string }) {
  return (
    <p
      role="status"
      className="flex min-h-64 flex-1 items-center justify-center gap-2 p-6 text-sm"
    >
      <Spinner aria-hidden="true" />
      {label}
    </p>
  )
}

function ErrorNotice({ children }: { children: string }) {
  return (
    <Alert variant="destructive" className="m-3 w-auto">
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  )
}

function OpenModel({ file, messages: m }: { file: File; messages: Copy }) {
  const worker = useRef<Worker | null>(null)
  const [model, setModel] = useState<Model | "invalid">()
  const [selection, setSelection] = useState<Selection>()
  useEffect(() => {
    const reader = new Worker(new URL("./reader.worker.ts", import.meta.url), {
      type: "module",
    })
    worker.current = reader
    reader.onmessage = ({ data }: MessageEvent<WorkerResponse>) => {
      if (data.type === "model") setModel(data.model)
      else if (data.type === "invalid") setModel("invalid")
      else {
        setSelection((current) =>
          current?.id === data.id
            ? {
                id: data.id,
                info: data.type === "element" ? data.info : "error",
              }
            : current
        )
      }
    }
    reader.onmessageerror = () => setModel("invalid")
    reader.onerror = (event) => {
      event.preventDefault()
      setModel("invalid")
    }
    reader.postMessage({ type: "open", file } satisfies WorkerRequest)
    return () => {
      worker.current = null
      reader.terminate()
    }
  }, [file])

  function select(id?: number) {
    if (id === selection?.id) return
    setSelection(id === undefined ? undefined : { id })
    if (id !== undefined)
      worker.current?.postMessage({
        type: "inspect",
        id,
      } satisfies WorkerRequest)
  }

  const loading = <Loading label={m.loading} />
  if (model === "invalid") return <ErrorNotice>{m.invalid}</ErrorNotice>
  if (!model) return loading
  return (
    <Suspense fallback={loading}>
      <ModelPanel
        model={model}
        messages={m}
        selection={selection}
        onSelect={select}
      />
    </Suspense>
  )
}

function Welcome({
  chooseFile,
  onExample,
  messages: m,
}: {
  chooseFile: () => void
  onExample: (file: File) => void
  messages: Copy
}) {
  const example = useRef<AbortController | null>(null)
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle")
  useEffect(() => () => example.current?.abort(), [])
  async function loadExample() {
    const controller = new AbortController()
    example.current = controller
    setStatus("loading")
    try {
      const response = await fetch(exampleUrl, { signal: controller.signal })
      if (!response.ok) throw new Error("Could not load IFC example")
      const blob = await response.blob()
      if (!controller.signal.aborted)
        onExample(new File([blob], "garden-studio.ifc"))
    } catch {
      if (!controller.signal.aborted) setStatus("error")
    }
  }

  return (
    <>
      <Empty className="min-h-72">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Building2 aria-hidden="true" />
          </EmptyMedia>
          <EmptyTitle>{m.drop}</EmptyTitle>
          <EmptyDescription>{m.privacy}</EmptyDescription>
        </EmptyHeader>
        <div className="flex flex-wrap justify-center gap-2">
          <Button data-file-open onClick={chooseFile}>
            <Folder data-icon="inline-start" aria-hidden="true" />
            {m.open}
          </Button>
          <Button
            variant="outline"
            disabled={status === "loading"}
            onClick={() => void loadExample()}
          >
            {status === "loading" && (
              <Spinner data-icon="inline-start" aria-hidden="true" />
            )}
            {m.example}
          </Button>
        </div>
      </Empty>
      {status === "error" && <ErrorNotice>{m.exampleError}</ErrorNotice>}
    </>
  )
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: Copy & { focus: string; exitFocus: string }
  lang: string
}) {
  const [selection, setSelection] = useState<{
    file: File | null
    key: number
  }>({ file: null, key: 0 })
  function open(file: File | null) {
    setSelection((previous) => ({ file, key: previous.key + 1 }))
  }
  return (
    <DocumentWorkspace
      tool="ifc-viewer"
      file={selection.file}
      onFile={open}
      accept=".ifc"
      active={Boolean(selection.file)}
      fitContent
      lang={lang}
      messages={m}
      renderEmpty={(chooseFile) => (
        <Welcome chooseFile={chooseFile} onExample={open} messages={m} />
      )}
    >
      {selection.file && (
        <OpenModel key={selection.key} file={selection.file} messages={m} />
      )}
    </DocumentWorkspace>
  )
}
