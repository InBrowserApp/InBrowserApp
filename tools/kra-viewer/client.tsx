import { useRef, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import {
  Download,
  FileImage,
  Maximize2,
  Scan,
  Upload,
} from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { readComposite } from "./read"
import type English from "./messages/en.json"

type Messages = typeof English

function CompositePreview({
  image,
  file,
  lang,
  messages: m,
  onInvalid,
}: {
  image: Blob
  file: File
  lang: string
  messages: Messages
  onInvalid: () => void
}) {
  const url = useObjectUrl(image)
  const [size, setSize] = useState<{ width: number; height: number }>()
  const [actual, setActual] = useState(false)
  const format = new Intl.NumberFormat(lang)
  const filename = file.name.replace(/\.[^.]+$/, "") + ".png"
  const SizeIcon = actual ? Maximize2 : Scan

  return (
    <>
      <div className="flex min-h-12 shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b px-3 py-2">
        {size && (
          <bdi className="text-sm text-muted-foreground tabular-nums">
            {format.format(size.width)} × {format.format(size.height)} px
          </bdi>
        )}
        <div className="ms-auto flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={!size}
            onClick={() => setActual(!actual)}
          >
            <SizeIcon data-icon="inline-start" aria-hidden="true" />
            {actual ? m.fit : m.actualSize}
          </Button>
          <Button
            type="button"
            disabled={!size}
            onClick={() => downloadBlob(image, filename)}
          >
            <Download data-icon="inline-start" aria-hidden="true" />
            {m.download}
          </Button>
        </div>
      </div>
      <div
        className="min-h-0 flex-1 overflow-auto bg-background bg-size-[24px_24px] p-3"
        style={{
          backgroundImage:
            "conic-gradient(var(--muted) 25%, transparent 0 50%, var(--muted) 0 75%, transparent 0)",
        }}
        dir="ltr"
      >
        {url && (
          <img
            src={url}
            alt={m.artwork}
            draggable={false}
            className={
              actual
                ? "mx-auto block max-w-none"
                : "block h-full w-full object-contain"
            }
            onLoad={({ currentTarget }) =>
              setSize({
                width: currentTarget.naturalWidth,
                height: currentTarget.naturalHeight,
              })
            }
            onError={onInvalid}
          />
        )}
      </div>
    </>
  )
}

export default function KraViewer({
  messages: m,
  language,
}: {
  messages: Messages
  language: string
}) {
  const [file, setFile] = useState<File | null>(null)
  const [result, setResult] = useState<Blob | "missing" | "invalid">()
  const request = useRef(0)

  function open(next: File | null) {
    const id = ++request.current
    setResult(undefined)
    setFile(next)
    if (!next) return
    void readComposite(next).then(
      (image) => {
        if (id === request.current) setResult(image)
      },
      () => {
        if (id === request.current) setResult("invalid")
      }
    )
  }

  async function openExample() {
    const id = ++request.current
    try {
      const { default: url } = await import("./assets/example.kra?url")
      const response = await fetch(url)
      if (!response.ok) throw new Error("Could not open example")
      const blob = await response.blob()
      if (id === request.current) open(new File([blob], "example.kra"))
    } catch {
      if (id === request.current) setResult("invalid")
    }
  }

  return (
    <DocumentWorkspace
      tool="kra-viewer"
      file={file}
      onFile={open}
      accept=".kra,application/x-krita"
      active={result instanceof Blob}
      lang={language}
      messages={m}
      renderEmpty={(chooseFile) => (
        <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
          <FileImage
            className="size-8 text-muted-foreground"
            aria-hidden="true"
          />
          <p className="text-sm text-muted-foreground">{m.dropHint}</p>
          <div className="mt-1 flex flex-wrap justify-center gap-2">
            <Button
              data-file-open
              type="button"
              className="min-h-11"
              onClick={chooseFile}
            >
              <Upload data-icon="inline-start" aria-hidden="true" />
              {m.open}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              onClick={() => void openExample()}
            >
              {m.example}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">{m.privacy}</p>
        </div>
      )}
    >
      {file && !result && (
        <p
          role="status"
          className="flex items-center gap-2 p-4 text-sm text-muted-foreground"
        >
          <Spinner aria-hidden="true" />
          {m.loading}
        </p>
      )}
      {result === "missing" && (
        <p role="status" className="p-4 text-sm text-muted-foreground">
          {m.missing}
        </p>
      )}
      {result === "invalid" && (
        <p role="alert" className="p-4 text-sm text-destructive">
          {m.invalid}
        </p>
      )}
      {file && result instanceof Blob && (
        <CompositePreview
          image={result}
          file={file}
          lang={language}
          messages={m}
          onInvalid={() =>
            setResult((current) => (current === result ? "invalid" : current))
          }
        />
      )}
    </DocumentWorkspace>
  )
}
