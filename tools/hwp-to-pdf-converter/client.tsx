import { useRef, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/ui/empty"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FileText } from "@workspace/ui/icons"
import { Toolbar } from "./toolbar"
import { useDocument } from "./use-document"
import { Batch } from "./batch"
import { pdfName } from "./conversion-copy"
import type { Messages } from "./types"

export default function Client({ messages: m }: { messages: Messages }) {
  const [{ files, revision }, setSelection] = useState({
    files: [] as File[],
    revision: 0,
  })
  const select = (files: File[]) => {
    setSelection((previous) => ({ files, revision: previous.revision + 1 }))
  }
  const file = files.length === 1 ? files[0]! : null
  const isBatch = files.length > 1
  const container = useRef<HTMLDivElement>(null)
  const openButton = useRef<HTMLButtonElement>(null)
  const { state, status, error, output } = useDocument(file, container, m)
  return (
    <>
      <DocumentWorkspace
        tool="hwp-to-pdf-converter"
        file={file}
        onFile={(next) => select(next ? [next] : [])}
        onFiles={select}
        openButtonRef={openButton}
        accept=".hwp,.hwpx"
        active={Boolean(file && !error)}
        messages={isBatch ? { ...m, reader: m.batchTitle } : m}
      >
        {file && error ? (
          <Alert variant="destructive">
            <AlertTitle>{m.error}</AlertTitle>
            <AlertDescription className="wrap-anywhere">
              {error}
            </AlertDescription>
          </Alert>
        ) : null}
        {isBatch && (
          <Batch
            key={revision}
            files={files}
            m={m}
            onClear={() => {
              select([])
              openButton.current?.focus({ preventScroll: true })
            }}
          />
        )}
        {files.length === 0 ? (
          <Empty className="min-h-52">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <FileText aria-hidden="true" />
              </EmptyMedia>
              <EmptyTitle>{m.drop}</EmptyTitle>
              <EmptyDescription>{m.privacy}</EmptyDescription>
              <EmptyDescription className="text-xs">
                {m.engineDownload}
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : null}
        <div
          className={file && !error ? "flex min-h-0 flex-1 flex-col" : "hidden"}
        >
          {output ? (
            <>
              <Alert className="shrink-0 rounded-none border-x-0 border-t-0">
                <AlertTitle>{m.notes}</AlertTitle>
                <AlertDescription>{m.layoutNotice}</AlertDescription>
              </Alert>
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b p-2">
                <p role="status" className="text-sm text-muted-foreground">
                  {m.ready.replace("{pages}", String(output.pages))}
                </p>
                <DocumentDownload
                  file={output.pdf}
                  filename={pdfName(file!.name)}
                  label={m.download}
                />
              </div>
              <Toolbar reader={output.reader} state={state} m={m} />
            </>
          ) : null}
          {status ? (
            <div className="flex shrink-0 flex-wrap items-center justify-center gap-2 p-3">
              <p
                role="status"
                className="flex items-center gap-2 text-sm wrap-anywhere"
              >
                <Spinner className="shrink-0" />
                {status}
              </p>
              <Button variant="outline" size="sm" onClick={() => select([])}>
                {m.cancel}
              </Button>
            </div>
          ) : null}
          <div className="relative min-h-32 min-w-0 flex-1 bg-muted">
            <div
              ref={container}
              className="pdf-reader-container absolute inset-0 overflow-auto"
              dir="ltr"
              // The scrollable PDF preview supports keyboard scrolling.
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
              role="region"
              aria-label={m.reader}
              aria-busy={Boolean(status)}
            >
              <div className="pdfViewer" />
            </div>
          </div>
        </div>
      </DocumentWorkspace>
      <p className="mt-2 text-xs text-muted-foreground">{m.fidelity}</p>
      <p className="mt-2 text-xs text-muted-foreground">{m.limitations}</p>
    </>
  )
}
