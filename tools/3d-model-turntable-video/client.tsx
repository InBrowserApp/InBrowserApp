import { lazy, Suspense, useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Video } from "@workspace/ui/icons"
import type { ModelFormat, OpenModel } from "@workspace/ui/model-viewer-loader"
import type Messages from "./messages/en.json"

const Studio = lazy(() => import("./studio"))
const formats: Partial<Record<string, ModelFormat>> = {
  ".glb": "gltf",
  ".gltf": "gltf",
  ".stl": "stl",
  ".obj": "obj",
  ".3mf": "3mf",
}

type Entry =
  | { kind: "loading" | "failed"; name: string }
  | { kind: "ready"; model: OpenModel }

function formatOf(file: File) {
  return formats[file.name.slice(file.name.lastIndexOf(".")).toLowerCase()]
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: typeof Messages
  lang: string
}) {
  const [entry, setEntry] = useState<Entry>()
  const active = useRef<AbortController>(null)
  const model = entry?.kind === "ready" ? entry.model : undefined
  useEffect(() => () => active.current?.abort(), [])
  useEffect(() => model?.dispose, [model])

  async function open(files?: File[]) {
    active.current?.abort()
    const file = files?.find(formatOf)
    const name = file?.name ?? files?.[0]?.name ?? ""
    const format = files ? file && formatOf(file) : "gltf"
    if (!format) {
      active.current = null
      setEntry({ kind: "failed", name })
      return
    }

    const request = new AbortController()
    active.current = request
    setEntry({ kind: "loading", name })
    try {
      const { exampleFile, loadModel } =
        await import("@workspace/ui/model-viewer-loader")
      const next = await loadModel(
        files ?? [await exampleFile(format)],
        format,
        request.signal
      )
      if (request.signal.aborted) {
        next.dispose()
        return
      }
      setEntry({ kind: "ready", model: next })
    } catch {
      if (!request.signal.aborted) setEntry({ kind: "failed", name })
    } finally {
      if (active.current === request) active.current = null
    }
  }

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={entry?.kind === "ready" ? entry.model.name : (entry?.name ?? "")}
        accept=".glb,.gltf,.stl,.obj,.3mf,.bin,.mtl,image/*"
        formats="GLB · glTF · STL · OBJ · 3MF"
        icon={Video}
        labels={{
          chooseFile: m.chooseFile,
          changeFile: m.changeFile,
          dropHint: m.dropHint,
          privacy: m.privacy,
        }}
        onFiles={(files) => void open(files)}
        example={{ label: m.example, onClick: () => void open() }}
      />
      {entry?.kind === "loading" && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.loading}
        </p>
      )}
      {entry?.kind === "failed" && (
        <Alert variant="destructive">
          <AlertDescription>{m.loadFailed}</AlertDescription>
        </Alert>
      )}
      {model?.missingResources && (
        <Alert>
          <AlertDescription>{m.missingResources}</AlertDescription>
        </Alert>
      )}
      {model && (
        <Suspense
          fallback={
            <p role="status" className="text-sm text-muted-foreground">
              {m.loading}
            </p>
          }
        >
          <Studio
            key={model.object.uuid}
            model={model}
            messages={m}
            lang={lang}
          />
        </Suspense>
      )}
    </div>
  )
}
