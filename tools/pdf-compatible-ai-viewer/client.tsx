import { useRef, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { PdfPreviewToolbar } from "@workspace/ui/components/tool/pdf-preview-toolbar"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@workspace/ui/components/ui/alert"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/ui/empty"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FilePenLine } from "@workspace/ui/icons"
import type { Messages } from "./types"
import { usePreview } from "./use-preview"

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [file, setFile] = useState<File | null>(null)
  const container = useRef<HTMLDivElement>(null)
  const { preview, state } = usePreview(file, container)
  const status = preview?.status
  const loading = status === "loading"
  const error =
    status && status !== "loading" && status !== "ready" ? m[status] : null
  const active = Boolean(file && !error)

  return (
    <DocumentWorkspace
      tool="pdf-compatible-ai-viewer"
      lang={lang}
      file={file}
      onFile={setFile}
      accept=".ai"
      active={active}
      messages={m}
    >
      {!file ? (
        <Empty className="min-h-80">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FilePenLine aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>{m.privacy}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : null}
      {error ? (
        <Alert variant="destructive">
          <AlertTitle>{m.error}</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}
      <div className={active ? "flex min-h-0 flex-1 flex-col" : "hidden"}>
        {preview?.status === "ready" ? (
          <PdfPreviewToolbar reader={preview.reader} state={state} m={m} />
        ) : null}
        {loading ? (
          <p
            role="status"
            className="flex items-center justify-center gap-2 border-b p-3 text-sm"
          >
            <Spinner className="shrink-0" />
            {m.loading}
          </p>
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
