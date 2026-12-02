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

type Source = {
  name: string
  sample: boolean
  signal: AbortSignal
  attachments: Attachment[]
  unreadable: number
}

type Attempt = {
  name: string
  state: "loading" | "openError" | "protectedError"
}

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [source, setSource] = useState<Source>()
  const [attempt, setAttempt] = useState<Attempt>()
  const [zip, setZip] = useState<"loading" | "error">()
  const opening = useRef<AbortController>(null)
  const active = useRef<AbortController>(null)
  const reading = attempt?.state === "loading"
  const count = source?.attachments.length ?? 0
  const numbers = new Intl.NumberFormat(lang)
  useEffect(
    () => () => {
      opening.current?.abort()
      active.current?.abort()
    },
    []
  )

  async function open(file?: File) {
    opening.current?.abort()
    const run = new AbortController()
    opening.current = run
    const { signal } = run
    const sample = !file
    const name = file?.name ?? "sample-invoice.pdf"
    setAttempt({ name, state: "loading" })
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
      if ("error" in result) {
        setAttempt({ name, state: result.error })
        return
      }
      active.current?.abort()
      active.current = run
      setZip(undefined)
      setSource({ name, sample, signal, ...result })
      setAttempt(undefined)
    } catch {
      if (!signal.aborted) setAttempt({ name, state: "openError" })
    } finally {
      if (opening.current === run) opening.current = null
    }
  }

  async function downloadAll() {
    if (!source || source.signal.aborted || zip === "loading") return
    const { signal } = source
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
    <div className="flex flex-col gap-4">
      <FileDropPicker
        name={source?.name ?? (reading ? attempt.name : "")}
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
      <p
        role="status"
        className={
          reading
            ? "flex items-center gap-2 p-3 text-sm text-muted-foreground"
            : "sr-only"
        }
      >
        {reading ? (
          <>
            <LoaderCircle
              className="size-4 shrink-0 animate-spin"
              aria-hidden="true"
            />
            <span className="min-w-0 wrap-anywhere">
              {m.reading} {source && <bdi>{attempt.name}</bdi>}
            </span>
          </>
        ) : (
          source &&
          !source.sample &&
          count > 0 && (
            <>
              <bdi>{source.name}</bdi> ·{" "}
              {m.attachments.replace("{count}", numbers.format(count))}
            </>
          )
        )}
      </p>
      {attempt && attempt.state !== "loading" && (
        <Alert variant="destructive" className="text-start">
          <AlertDescription>
            <bdi className="mb-1 block font-medium wrap-anywhere">
              {attempt.name}
            </bdi>
            <p>{m[attempt.state]}</p>
          </AlertDescription>
        </Alert>
      )}
      {source && (
        <>
          {source.unreadable > 0 && (
            <Alert role="status" className="text-start">
              <AlertDescription>
                {m.unreadable.replace(
                  "{count}",
                  numbers.format(source.unreadable)
                )}
              </AlertDescription>
            </Alert>
          )}
          {count > 0 ? (
            <AttachmentResults
              items={source.attachments}
              busy={zip === "loading"}
              focusHeading={source.sample}
              downloadAll={() => void downloadAll()}
              lang={lang}
              messages={m}
            />
          ) : (
            !source.unreadable && (
              <Alert role="status" className="text-start">
                <Search aria-hidden="true" />
                <AlertTitle>{m.noAttachments}</AlertTitle>
                <AlertDescription>{m.noAttachmentsHint}</AlertDescription>
              </Alert>
            )
          )}
          {zip === "error" && (
            <Alert variant="destructive" className="text-start">
              <AlertDescription>{m.zipError}</AlertDescription>
            </Alert>
          )}
        </>
      )}
    </div>
  )
}
