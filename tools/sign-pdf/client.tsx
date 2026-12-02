import { useEffect, useRef, useState } from "react"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, FileText, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { sizeBox } from "./core/layout"
import { openDocument } from "./pdf-preview"
import { Preview, usePagePreview } from "./preview"
import { SignatureControls } from "./signature-controls"
import { SignatureEditor } from "./signature-editor"
import type { Box, Messages, Placement, SignatureImage } from "./types"

type Session = { key: number; file: File; pdf: PDFDocumentProxy }

export default function SignPdf({ messages }: { messages: Messages }) {
  const [session, setSession] = useState<Session>()
  const [opening, setOpening] = useState(false)
  const [openError, setOpenError] = useState(false)
  const pending = useRef<AbortController | null>(null)
  const current = useRef<AbortController | null>(null)

  useEffect(
    () => () => {
      pending.current?.abort()
      current.current?.abort()
    },
    []
  )

  async function pick(file: File) {
    pending.current?.abort()
    const request = new AbortController()
    pending.current = request
    setOpening(true)
    setOpenError(false)
    try {
      const pdf = await openDocument(file, request.signal)
      if (request.signal.aborted) return
      current.current?.abort()
      current.current = request
      setSession((previous) => ({ key: (previous?.key ?? 0) + 1, file, pdf }))
    } catch {
      if (!request.signal.aborted) setOpenError(true)
    } finally {
      if (pending.current === request) {
        pending.current = null
        setOpening(false)
      }
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <FileDropPicker
        accept="application/pdf,.pdf"
        formats="PDF"
        icon={FileText}
        name={session?.file.name ?? ""}
        onFile={(file) => void pick(file)}
        labels={{
          chooseFile: messages.choosePdf,
          changeFile: messages.changePdf,
          dropHint: messages.dropPdf,
          privacy: session ? undefined : messages.localOnly,
        }}
      />
      {opening && (
        <p
          role="status"
          className="flex items-center gap-2 px-2 text-sm text-muted-foreground"
        >
          <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          {messages.opening}
        </p>
      )}
      {openError && (
        <Alert variant="destructive">
          <AlertDescription>{messages.openError}</AlertDescription>
        </Alert>
      )}
      {session && (
        <Editor key={session.key} session={session} messages={messages} />
      )}
    </div>
  )
}

function Editor({
  session: { file, pdf },
  messages,
}: {
  session: Session
  messages: Messages
}) {
  const [page, setPage] = useState(1)
  const [marks, setMarks] = useState<Placement[]>([])
  const [active, setActive] = useState<number>()
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState<"saved" | "error">()
  const nextId = useRef(1)
  const rendered = usePagePreview(pdf, page)
  const pageMarks = marks.filter((mark) => mark.page === page)
  const selected = pageMarks.find((mark) => mark.id === active)

  function changeMark(id: number, box: Box) {
    setMarks((previous) =>
      previous.map((mark) => (mark.id === id ? { ...mark, box } : mark))
    )
    setStatus(undefined)
  }

  function place(image: SignatureImage) {
    if (!rendered) return
    const { view } = rendered
    const id = nextId.current++
    const offset = (pageMarks.length % 4) * 0.035
    const box = sizeBox(
      0.15 + offset,
      0.76 - offset,
      29,
      (image.aspect * view.height) / view.width
    )
    setMarks((previous) => [...previous, { id, page, view, image, box }])
    setActive(id)
    setStatus(undefined)
    requestAnimationFrame(() => {
      document.getElementById(`pdf-signature-placement-${id}`)?.focus()
    })
  }

  async function save() {
    setSaving(true)
    setStatus(undefined)
    try {
      const [{ signPdf }, data] = await Promise.all([
        import("./core/sign-pdf"),
        file.arrayBuffer(),
      ])
      const bytes = await signPdf(data, marks)
      downloadBlob(
        new Blob([new Uint8Array(bytes)], { type: "application/pdf" }),
        `${file.name.replace(/\.pdf$/i, "")}-signed.pdf`
      )
      setStatus("saved")
    } catch {
      setStatus("error")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="grid min-w-0 items-start gap-3 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
      <SignatureEditor
        messages={messages}
        canPlace={Boolean(rendered)}
        onPlace={place}
      />
      <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <Preview
          page={page}
          pageCount={pdf.numPages}
          rendered={rendered}
          marks={pageMarks}
          selected={selected}
          messages={messages}
          onPage={setPage}
          onSelect={setActive}
          onChange={changeMark}
        />
      </div>
      <div className="flex min-w-0 flex-col gap-3 lg:col-start-1 lg:row-start-2">
        {selected && rendered && (
          <SignatureControls
            box={selected.box}
            messages={messages}
            onChange={(box) => changeMark(selected.id, box)}
            onRemove={() => {
              setMarks((previous) =>
                previous.filter((mark) => mark.id !== selected.id)
              )
              setStatus(undefined)
              requestAnimationFrame(() => {
                document.getElementById("sign-pdf-page-number")?.focus()
              })
            }}
          />
        )}
        <Button
          type="button"
          className="min-h-11 whitespace-normal"
          disabled={!marks.length || saving}
          onClick={() => void save()}
        >
          {saving ? (
            <LoaderCircle
              data-icon="inline-start"
              className="animate-spin"
              aria-hidden="true"
            />
          ) : (
            <Download data-icon="inline-start" aria-hidden="true" />
          )}
          {saving ? messages.saving : messages.download}
        </Button>
        {status === "saved" && (
          <p role="status" className="px-2 text-sm text-muted-foreground">
            {messages.saved}
          </p>
        )}
        {status === "error" && (
          <Alert variant="destructive">
            <AlertDescription>{messages.saveError}</AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  )
}
