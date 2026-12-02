import { lazy, Suspense, useEffect, useState } from "react"
import { exampleStepFile } from "@workspace/model-mesh/step-example"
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
import { Folder, ScanLine } from "@workspace/ui/icons"
import type { ModelFormat, OpenModel } from "@workspace/ui/model-viewer-loader"
import type { ModelViewerMessages } from "@workspace/ui/model-viewer-messages"
import type English from "./messages/en.json"

const SectionPanel = lazy(() => import("./section-panel"))
const formats = {
  ".step": "step",
  ".stp": "step",
  ".stl": "stl",
  ".obj": "obj",
  ".ply": "ply",
  ".glb": "gltf",
} as const satisfies Record<string, ModelFormat>
const extensions = Object.keys(formats)

export type Messages = typeof English &
  Pick<
    ModelViewerMessages,
    | "focus"
    | "exitFocus"
    | "fit"
    | "zoomIn"
    | "zoomOut"
    | "controls"
    | "touchControls"
  >

async function openFile(file: File, signal: AbortSignal) {
  const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase()
  const format = formats[extension as keyof typeof formats]
  if (!format) throw new Error("Unknown model format")
  const { loadModel } = await import("@workspace/ui/model-viewer-loader")
  return loadModel([file], format, signal, { preciseBounds: format === "gltf" })
}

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

function OpenSection({
  file,
  messages: m,
  lang,
}: {
  file: File
  messages: Messages
  lang: string
}) {
  const [state, setState] = useState<OpenModel | "invalid">()
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    let model: OpenModel | undefined
    void openFile(file, signal).then(
      (opened) => {
        if (signal.aborted) opened.dispose()
        else {
          model = opened
          setState(model)
        }
      },
      () => {
        if (!signal.aborted) setState("invalid")
      }
    )
    return () => {
      controller.abort()
      model?.dispose()
    }
  }, [file])
  const loading = <Loading label={m.loading} />
  if (!state) return loading
  if (state === "invalid")
    return (
      <Alert variant="destructive" className="m-3 w-auto">
        <AlertDescription>{m.invalid}</AlertDescription>
      </Alert>
    )
  return (
    <Suspense fallback={loading}>
      <SectionPanel model={state} messages={m} lang={lang} />
    </Suspense>
  )
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [selection, setSelection] = useState<{
    file: File | null
    key: number
  }>({ file: null, key: 0 })
  function open(file: File | null) {
    setSelection((current) => ({ file, key: current.key + 1 }))
  }
  return (
    <DocumentWorkspace
      tool="3d-section-viewer"
      file={selection.file}
      onFile={open}
      accept={extensions.join(",")}
      active={Boolean(selection.file)}
      fitContent
      lang={lang}
      messages={m}
      renderEmpty={(chooseFile) => (
        <Empty className="min-h-72">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <ScanLine aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>
              <bdi>
                {extensions
                  .map((extension) => extension.slice(1).toUpperCase())
                  .join(", ")}
              </bdi>
              <br />
              {m.privacy}
            </EmptyDescription>
          </EmptyHeader>
          <div className="flex flex-wrap justify-center gap-2">
            <Button data-file-open onClick={chooseFile}>
              <Folder data-icon="inline-start" aria-hidden="true" />
              {m.open}
            </Button>
            <Button variant="outline" onClick={() => open(exampleStepFile())}>
              {m.example}
            </Button>
          </div>
        </Empty>
      )}
    >
      {selection.file && (
        <OpenSection
          key={selection.key}
          file={selection.file}
          messages={m}
          lang={lang}
        />
      )}
    </DocumentWorkspace>
  )
}
