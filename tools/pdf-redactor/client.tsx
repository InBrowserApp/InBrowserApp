import { ExpandableWorkspace } from "@workspace/ui/components/tool/expandable-workspace"
import { useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Card } from "@workspace/ui/components/ui/card"
import { FileText, Lock, Upload } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import Editor, { Problem } from "./editor"
import { usePdf } from "./use-pdf"
import type { Messages } from "./types"

type Props = { messages: Messages; lang?: string }

export default function PdfRedactor({ messages, lang = "en" }: Props) {
  const picker = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [dragging, setDragging] = useState(false)
  const [progress, setProgress] = useState(0)
  const busy = progress > 0
  const { source, loading, failed } = usePdf(file)

  return (
    <ExpandableWorkspace
      label={messages.pagePreview}
      messages={messages}
      active={Boolean(source)}
    >
      <div
        className="space-y-3"
        onDragOver={(event) => {
          event.preventDefault()
          if (!source || failed) setDragging(true)
        }}
        onDragLeave={(event) => {
          if (
            !event.currentTarget.contains(event.relatedTarget as Node | null)
          ) {
            setDragging(false)
          }
        }}
        onDrop={(event) => {
          event.preventDefault()
          setDragging(false)
          const next = event.dataTransfer.files[0]
          if ((!source || failed) && next) setFile(next)
        }}
      >
        <input
          ref={picker}
          type="file"
          accept=".pdf,application/pdf"
          aria-label={messages.choosePdf}
          className="hidden"
          disabled={busy}
          onChange={(event) => {
            const next = event.currentTarget.files?.[0]
            if (next) setFile(next)
            event.currentTarget.value = ""
          }}
        />
        <Card
          className={cn(
            "gap-0 overflow-hidden py-0",
            dragging && "ring-2 ring-ring"
          )}
        >
          {source ? (
            <Editor
              key={source.id}
              document={source.document}
              name={source.file.name}
              messages={messages}
              lang={lang}
              onChange={() => picker.current?.click()}
              progress={progress}
              onProgress={setProgress}
            />
          ) : (
            <div className="p-4 sm:p-6">
              <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-border bg-muted/35 p-5 text-center">
                <span className="rounded-xl border bg-background p-3 text-muted-foreground">
                  <FileText className="size-6" aria-hidden="true" />
                </span>
                <p className="text-base font-medium" role="status">
                  {loading ? messages.opening : messages.dropPdf}
                </p>
                <Button type="button" onClick={() => picker.current?.click()}>
                  <Upload aria-hidden="true" />
                  {messages.choosePdf}
                </Button>
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Lock className="size-3.5" aria-hidden="true" />
                  {messages.localOnly}
                </p>
              </div>
            </div>
          )}
        </Card>
        {source && loading && (
          <p role="status" className="px-3 text-sm text-muted-foreground">
            {messages.opening} <bdi>{file?.name}</bdi>
          </p>
        )}
        {failed && (
          <Problem>
            <bdi className="block font-medium">{failed.name}</bdi>
            {messages.openError}
          </Problem>
        )}
      </div>
    </ExpandableWorkspace>
  )
}
