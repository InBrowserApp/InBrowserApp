import { useEffect, useRef, useState } from "react"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Box, FolderInput, FolderPlus } from "@workspace/ui/icons"
import { units } from "@workspace/ui/lib/planar-measurement"
import {
  ConversionOptions,
  filePath,
  modelDefaults,
} from "./conversion-options"
import { Preview } from "./preview"
import type { ChangeEvent } from "react"
import type { Selection } from "./conversion-options"
import type { convert } from "./convert"
import type English from "./messages/en.json"

type Result = Awaited<ReturnType<typeof convert>>
type InputStatus = "loadingSample" | "noModel" | "failed"

const assetExtensions = /\.(mtl|png|jpe?g|webp)$/i
const modelExtensions = /\.(stl|obj)$/i
const isStl = (file: File) => /\.stl$/i.test(file.name)
export default function Client({ messages: m }: { messages: typeof English }) {
  const [selection, setSelection] = useState<Selection>()
  const [completed, setCompleted] = useState<{
    selection: Selection
    result: Result | null
  }>()
  const [inputStatus, setInputStatus] = useState<InputStatus>()
  const sampleRequest = useRef(0)
  const folder = useRef<HTMLInputElement>(null)
  const assets = useRef<HTMLInputElement>(null)
  const model = selection?.models[selection.index]
  const acceptsAssets = model !== undefined && !isStl(model)
  const result =
    completed?.selection === selection ? completed?.result : undefined
  const working =
    inputStatus === "loadingSample" || (selection && result === undefined)
  const inputError = inputStatus === "loadingSample" ? undefined : inputStatus
  const error = inputError ?? (result === null ? "failed" : undefined)

  useEffect(() => {
    if (!selection) return
    const { models, index, assets, unit, up } = selection
    const controller = new AbortController()
    void import("./convert")
      .then(({ convert }) =>
        convert(
          models[index]!,
          assets,
          units[unit]!.millimeters / 1000,
          up,
          controller.signal
        )
      )
      .catch(() => null)
      .then((result) => {
        if (!controller.signal.aborted) setCompleted({ selection, result })
      })
    return () => controller.abort()
  }, [selection])

  function openFiles(files: File[]) {
    if (!files.length) return
    sampleRequest.current++
    setInputStatus(undefined)
    const models = files.filter((file) => modelExtensions.test(file.name))
    const companions = files.filter((file) => assetExtensions.test(file.name))
    if (models.length) {
      setSelection({
        models,
        index: 0,
        assets: companions,
        ...modelDefaults(models[0]!),
      })
    } else if (!selection) {
      setInputStatus("noModel")
    } else if (acceptsAssets && companions.length) {
      const merged = new Map(
        selection.assets.map((file) => [filePath(file), file])
      )
      for (const file of companions) merged.set(filePath(file), file)
      setSelection({ ...selection, assets: [...merged.values()] })
    }
  }

  function pickFiles(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    openFiles(Array.from(input.files ?? []))
    input.value = ""
  }

  async function sample(format: "stl" | "obj") {
    const request = ++sampleRequest.current
    setInputStatus("loadingSample")
    try {
      const files =
        format === "stl"
          ? [
              await (
                await import("@workspace/ui/model-viewer-loader")
              ).exampleFile("stl"),
            ]
          : await (await import("./sample")).texturedExample()
      if (sampleRequest.current === request) openFiles(files)
    } catch {
      if (sampleRequest.current === request) setInputStatus("failed")
    }
  }

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={model?.name ?? ""}
        accept=".stl,.obj,.mtl,.png,.jpg,.jpeg,.webp"
        formats="STL · OBJ"
        icon={Box}
        labels={m}
        onFiles={openFiles}
      />
      <input
        ref={folder}
        hidden
        type="file"
        multiple
        {...{ webkitdirectory: "" }}
        onChange={pickFiles}
      />
      <input
        ref={assets}
        hidden
        type="file"
        multiple
        accept=".mtl,.png,.jpg,.jpeg,.webp"
        onChange={pickFiles}
      />
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          className="min-h-11"
          onClick={() => folder.current?.click()}
        >
          <FolderInput data-icon="inline-start" aria-hidden="true" />
          {m.chooseFolder}
        </Button>
        {!model && (
          <>
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              onClick={() => void sample("obj")}
            >
              {m.exampleObj}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              onClick={() => void sample("stl")}
            >
              {m.exampleStl}
            </Button>
          </>
        )}
        {acceptsAssets && (
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            onClick={() => assets.current?.click()}
          >
            <FolderPlus data-icon="inline-start" aria-hidden="true" />
            {m.addAssets}
          </Button>
        )}
      </div>
      {selection && (
        <ConversionOptions
          selection={selection}
          messages={m}
          onChange={setSelection}
        />
      )}
      {working && (
        <p role="status" className="flex items-center gap-2 text-sm">
          <Spinner aria-hidden="true" />
          {m.converting}
        </p>
      )}
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{m[error]}</AlertDescription>
        </Alert>
      )}
      {result && (
        <>
          {result.missing && (
            <Alert>
              <AlertDescription>
                <p>{m.missing}</p>
                {result.missingPaths.length > 0 && (
                  <ul className="list-disc space-y-1 ps-4">
                    {result.missingPaths.map((path) => (
                      <li key={path} className="break-all">
                        <bdi>{path}</bdi>
                      </li>
                    ))}
                  </ul>
                )}
              </AlertDescription>
            </Alert>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3 max-sm:[&>a]:min-h-11">
            <div className="min-w-0">
              <p role="status" className="text-xs text-muted-foreground">
                {m.output}
              </p>
              <p className="font-medium break-all">
                <bdi>{result.name}</bdi>
              </p>
            </div>
            <DocumentDownload
              file={result.glb}
              filename={result.name}
              label={m.download}
              focusOnReady
            />
          </div>
          <Preview
            key={result.name}
            glb={result.glb}
            name={result.name}
            messages={m}
          />
        </>
      )}
    </div>
  )
}
