import { useRef, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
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
import { Monitor } from "@workspace/ui/icons"
import { Toolbar } from "./toolbar"
import type { Messages } from "./types"
import { usePresentation } from "./use-presentation"

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [file, setFile] = useState<File | null>(null)
  const container = useRef<HTMLDivElement>(null)
  const { preview, state } = usePresentation(file, container)
  const status = preview?.status
  const error = status === "failed" || status === "engineUnavailable"
  const loading = status === "loading" || status === "converting"

  return (
    <DocumentWorkspace
      tool="odp-viewer"
      lang={lang}
      file={file}
      onFile={setFile}
      accept=".odp,application/vnd.oasis.opendocument.presentation"
      active={Boolean(file && !error)}
      messages={m}
    >
      {!file ? (
        <Empty className="min-h-80">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Monitor aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>{m.privacy}</EmptyDescription>
            <EmptyDescription className="text-xs">
              {m.engineDownload}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : null}
      {error ? (
        <Alert variant="destructive">
          <AlertTitle>{m.error}</AlertTitle>
          <AlertDescription>{m[status]}</AlertDescription>
        </Alert>
      ) : null}
      <div
        className={file && !error ? "flex min-h-0 flex-1 flex-col" : "hidden"}
      >
        {preview?.status === "ready" ? (
          <Toolbar reader={preview.reader} state={state} m={m} />
        ) : null}
        {loading ? (
          <div className="flex shrink-0 flex-wrap items-center justify-center gap-2 border-b p-3">
            <p role="status" className="flex items-center gap-2 text-sm">
              <Spinner className="shrink-0" />
              {m[status]}
            </p>
            <Button variant="outline" size="sm" onClick={() => setFile(null)}>
              {m.cancel}
            </Button>
          </div>
        ) : null}
        <div className="relative min-h-32 min-w-0 flex-1 bg-muted">
          <div
            ref={container}
            className="pdf-reader-container absolute inset-0 overflow-auto"
            dir="ltr"
            // The preview supports keyboard scrolling.
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
            tabIndex={0}
            role="region"
            aria-label={m.reader}
            aria-busy={loading}
          >
            <div className="pdfViewer" />
          </div>
        </div>
      </div>
    </DocumentWorkspace>
  )
}
