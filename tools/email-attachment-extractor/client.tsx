import { useState } from "react"
import { ArchivePanel } from "./archive-panel"
import { Result } from "./result"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import {
  Alert,
  AlertTitle,
  AlertDescription,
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
import { Paperclip } from "@workspace/ui/icons"
import { useDocument } from "./use-document"
import type { Messages } from "./types"

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [file, setFile] = useState<File | null>(null)
  const archive =
    file && (/\.mbox$/i.test(file.name) || !file.name.includes("."))
      ? file
      : null
  const { output, error, loading } = useDocument(archive ? null : file, m)
  return (
    <DocumentWorkspace
      tool="email-attachment-extractor"
      file={file}
      onFile={setFile}
      fitContent
      accept=""
      active={Boolean(file && !error)}
      messages={m}
    >
      {archive ? (
        <ArchivePanel
          file={archive}
          lang={lang}
          messages={m}
          cancel={() => setFile(null)}
        />
      ) : (
        <>
          {error ? (
            <Alert variant="destructive">
              <AlertTitle>{m.error}</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}
          {!file ? (
            <Empty className="min-h-80">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Paperclip aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle>{m.drop}</EmptyTitle>
                <EmptyDescription>{m.privacy}</EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : null}
          {loading ? (
            <div className="flex flex-1 flex-wrap items-center justify-center gap-2 p-6">
              <p role="status" className="flex items-center gap-2 text-sm">
                <Spinner />
                {m.reading}
              </p>
              <Button variant="outline" size="sm" onClick={() => setFile(null)}>
                {m.cancel}
              </Button>
            </div>
          ) : null}
          {output ? <Result output={output} messages={m} /> : null}
        </>
      )}
    </DocumentWorkspace>
  )
}
