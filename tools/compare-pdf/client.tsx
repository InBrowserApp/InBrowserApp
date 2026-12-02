import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { FileDiff, FileText, LoaderCircle } from "@workspace/ui/icons"
import { Comparison } from "./comparison"
import type { Messages, Session } from "./types"

type Work =
  | { state: "opening" | "error" }
  | { state: "comparing"; done: number; total: number }
  | { state: "ready"; session: Session }

export default function ComparePdf({ messages }: { messages: Messages }) {
  const [original, setOriginal] = useState<File>()
  const [revised, setRevised] = useState<File>()
  const [work, setWork] = useState<Work>()
  const active = useRef<AbortController | null>(null)
  const running = work?.state === "opening" || work?.state === "comparing"

  useEffect(() => () => active.current?.abort(), [])

  function cancel() {
    active.current?.abort()
    active.current = null
    setWork(undefined)
  }

  async function compare(files: [File, File]) {
    active.current?.abort()
    const request = new AbortController()
    active.current = request
    setWork({ state: "opening" })
    try {
      const { compareDocuments } = await import("./pdf")
      const session = await compareDocuments(
        files,
        request.signal,
        (done, total) => {
          if (!request.signal.aborted)
            setWork({ state: "comparing", done, total })
        }
      )
      if (!request.signal.aborted) setWork({ state: "ready", session })
    } catch {
      if (request.signal.aborted) return
      request.abort()
      setWork({ state: "error" })
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="grid gap-3 md:grid-cols-2">
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">
            {messages.original}
          </legend>
          <FileDropPicker
            name={original?.name ?? ""}
            accept="application/pdf,.pdf"
            formats="PDF"
            icon={FileText}
            onFile={(file) => {
              cancel()
              setOriginal(file)
            }}
            labels={{
              chooseFile: messages.chooseOriginal,
              changeFile: messages.changePdf,
              dropHint: messages.dropPdf,
            }}
          />
        </fieldset>
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">
            {messages.revised}
          </legend>
          <FileDropPicker
            name={revised?.name ?? ""}
            accept="application/pdf,.pdf"
            formats="PDF"
            icon={FileText}
            onFile={(file) => {
              cancel()
              setRevised(file)
            }}
            labels={{
              chooseFile: messages.chooseRevised,
              changeFile: messages.changePdf,
              dropHint: messages.dropPdf,
            }}
          />
        </fieldset>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          className="min-h-11"
          disabled={running || !original || !revised}
          onClick={() => void compare([original!, revised!])}
        >
          <FileDiff data-icon="inline-start" aria-hidden="true" />
          {messages.compare}
        </Button>
        {running ? (
          <>
            <p
              role="status"
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <LoaderCircle
                className="size-4 animate-spin"
                aria-hidden="true"
              />
              {work.state === "opening"
                ? messages.opening
                : messages.progress
                    .replace("{done}", String(work.done))
                    .replace("{total}", String(work.total))}
            </p>
            <Button type="button" variant="ghost" onClick={cancel}>
              {messages.cancel}
            </Button>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{messages.localOnly}</p>
        )}
      </div>
      {work?.state === "error" && (
        <Alert variant="destructive">
          <AlertDescription>{messages.compareError}</AlertDescription>
        </Alert>
      )}
      {work?.state === "ready" && (
        <Comparison session={work.session} messages={messages} />
      )}
    </div>
  )
}
