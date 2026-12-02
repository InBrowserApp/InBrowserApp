import { useEffect, useState } from "react"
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
import { FileArchive, Folder } from "@workspace/ui/icons"
import { MissingKmlError, openKmz, validateKml } from "./convert"
import { kmlExample } from "./example"
import { ResultPanel } from "./result-panel"
import type English from "./messages/en.json"

export type Messages = typeof English
export type Input =
  | { kind: "kml" }
  | { kind: "kmz"; data: Awaited<ReturnType<typeof openKmz>> }
type ErrorKey = "invalidKml" | "invalidKmz" | "missingKml"

function OpenFile({
  file,
  messages: m,
  lang,
}: {
  file: File
  messages: Messages
  lang: string
}) {
  const [opened, setOpened] = useState<Input | ErrorKey>()
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    const isKmz = file.name.toLowerCase().endsWith(".kmz")
    let close: (() => Promise<void>) | undefined
    async function inspect() {
      try {
        if (isKmz) {
          const data = await openKmz(file, signal)
          if (signal.aborted) await data.archive.dispose()
          else {
            close = data.archive.dispose
            setOpened({ kind: "kmz", data })
          }
        } else {
          if (!file.name.toLowerCase().endsWith(".kml"))
            throw new Error("Expected a KML file")
          await validateKml(file, signal)
          if (!signal.aborted) setOpened({ kind: "kml" })
        }
      } catch (error) {
        if (!signal.aborted)
          setOpened(
            error instanceof MissingKmlError
              ? "missingKml"
              : isKmz
                ? "invalidKmz"
                : "invalidKml"
          )
      }
    }
    void inspect()
    return () => {
      controller.abort()
      void close?.().catch(() => {})
    }
  }, [file])
  if (!opened)
    return (
      <p role="status" className="flex items-center gap-2 p-4 text-sm">
        <Spinner aria-hidden="true" />
        {m.opening}
      </p>
    )
  if (typeof opened === "string")
    return (
      <Alert role="alert" variant="destructive" className="m-3 w-auto">
        <AlertDescription>{m[opened]}</AlertDescription>
      </Alert>
    )
  return <ResultPanel file={file} input={opened} messages={m} lang={lang} />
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
      tool="kml-kmz-converter"
      file={selection.file}
      onFile={open}
      accept=".kml,.kmz,application/vnd.google-earth.kml+xml,application/vnd.google-earth.kmz"
      active={Boolean(selection.file)}
      fitContent
      messages={m}
      lang={lang}
      renderEmpty={(chooseFile) => (
        <Empty className="min-h-72">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FileArchive aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>
              {m.formats} {m.privacy}
            </EmptyDescription>
          </EmptyHeader>
          <div className="flex flex-wrap justify-center gap-2">
            <Button onClick={chooseFile} data-file-open>
              <Folder aria-hidden="true" />
              {m.open}
            </Button>
            <Button variant="outline" onClick={() => open(kmlExample())}>
              {m.example}
            </Button>
          </div>
        </Empty>
      )}
    >
      {selection.file && (
        <OpenFile
          key={selection.key}
          file={selection.file}
          messages={m}
          lang={lang}
        />
      )}
    </DocumentWorkspace>
  )
}
