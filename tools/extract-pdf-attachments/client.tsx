import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@workspace/ui/components/ui/alert"
import { LoaderCircle, Paperclip, Search } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { AttachmentResults } from "./results"
import sampleUrl from "./sample-attachments.pdf?url"
import type { Attachment } from "./attachments"
import type { Messages } from "./types"

type Source =
  | { name: string; state: "loading" | "openError" | "protectedError" }
  | {
      name: string
      state: "ready"
      attachments: Attachment[]
      unreadable: number
    }

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [source, setSource] = useState<Source>()
  const [zip, setZip] = useState<"loading" | "error">()
  const active = useRef<AbortController>(null)
  useEffect(() => () => active.current?.abort(), [])

  async function open(file?: File) {
    active.current?.abort()
    const run = new AbortController()
    active.current = run
    const { signal } = run
    const name = file?.name ?? "sample-invoice.pdf"
    setSource({ name, state: "loading" })
    setZip(undefined)
    try {
      const { extractAttachments } = await import("./attachments")
      if (!file) {
        const response = await fetch(sampleUrl, { signal })
        if (!response.ok) throw new Error("Sample unavailable")
        file = new File([await response.blob()], name, {
          type: "application/pdf",
        })
      }
      const result = await extractAttachments(file, signal)
      if (signal.aborted) return
      setSource(
        "error" in result
          ? { name, state: result.error }
          : { name, state: "ready", ...result }
      )
    } catch {
      if (!signal.aborted) setSource({ name, state: "openError" })
    }
  }

  async function downloadAll() {
    if (source?.state !== "ready" || zip === "loading" || !active.current)
      return
    const { signal } = active.current
    setZip("loading")
    try {
      const { createZip } = await import("@workspace/archive/write-zip")
      const items = source.attachments.map(({ file }) => ({
        path: file.name,
        file,
      }))
      const blob = await createZip(items, 6, signal, () => {})
      signal.throwIfAborted()
      downloadBlob(
        blob,
        `${source.name.replace(/\.pdf$/i, "")}-attachments.zip`
      )
      setZip(undefined)
    } catch {
      if (!signal.aborted) setZip("error")
    }
  }

  return (
    <div className="space-y-4">
      <FileDropPicker
        name={source?.name ?? ""}
        compactName
        accept=".pdf,application/pdf"
        formats="PDF"
        icon={Paperclip}
        labels={{
          chooseFile: m.open,
          changeFile: m.change,
          dropHint: m.drop,
          privacy: m.privacy,
        }}
        example={{ label: m.sample, onClick: () => void open() }}
        onFile={(file) => void open(file)}
      />
      {source?.state === "loading" && (
        <p
          role="status"
          className="flex items-center gap-2 p-3 text-sm text-muted-foreground"
        >
          <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          {m.reading}
        </p>
      )}
      {(source?.state === "openError" ||
        source?.state === "protectedError") && (
        <Alert variant="destructive">
          <AlertDescription>{m[source.state]}</AlertDescription>
        </Alert>
      )}
      {source?.state === "ready" && (
        <>
          {source.unreadable > 0 && (
            <Alert>
              <AlertDescription>
                {m.unreadable.replace(
                  "{count}",
                  new Intl.NumberFormat(lang).format(source.unreadable)
                )}
              </AlertDescription>
            </Alert>
          )}
          {source.attachments.length > 0 ? (
            <AttachmentResults
              items={source.attachments}
              busy={zip === "loading"}
              downloadAll={() => void downloadAll()}
              lang={lang}
              messages={m}
            />
          ) : (
            !source.unreadable && (
              <Alert>
                <Search aria-hidden="true" />
                <AlertTitle>{m.noAttachments}</AlertTitle>
                <AlertDescription>{m.noAttachmentsHint}</AlertDescription>
              </Alert>
            )
          )}
          {zip === "error" && (
            <Alert variant="destructive">
              <AlertDescription>{m.zipError}</AlertDescription>
            </Alert>
          )}
        </>
      )}
    </div>
  )
}
