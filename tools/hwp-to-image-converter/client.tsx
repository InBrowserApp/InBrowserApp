import { useMemo, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/ui/empty"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FileImage } from "@workspace/ui/icons"
import { useDocument } from "@tool/hwp-viewer/document"
import { SlideExport as PageExport } from "@tool/pptx-to-image-converter/page-export"
import { renderPage } from "./render"
import type en from "./messages/en.json"
export type Messages = typeof en

export default function Client({ messages: m }: { messages: Messages }) {
  const [file, setFile] = useState<File | null>(null)
  const state = useDocument(file, m)
  const source = state?.document
  const render = useMemo(() => source && renderPage(source), [source])
  const error = state?.error
  return (
    <DocumentWorkspace
      tool="hwp-to-image-converter"
      file={file}
      onFile={setFile}
      accept=".hwp,.hwpx,application/x-hwp,application/hwp+zip"
      active={Boolean(source)}
      fitContent
      messages={m}
    >
      {!file ? (
        <Empty className="min-h-48">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FileImage aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>{m.privacy}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : null}
      {file && !error && !source ? (
        <p
          role="status"
          className="flex items-center justify-center gap-2 p-6 text-sm"
        >
          <Spinner />
          {m.reading}
        </p>
      ) : null}
      {error ? (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}
      {source && render ? (
        <PageExport
          unit="page"
          notice={m.fontNotice}
          file={state.file}
          total={source.total}
          render={render}
          messages={m}
        />
      ) : null}
    </DocumentWorkspace>
  )
}
