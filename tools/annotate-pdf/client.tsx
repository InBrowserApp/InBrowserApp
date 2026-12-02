import { useEffect, useRef, useState } from "react"
import type { ReaderState } from "@workspace/pdf-reader"
import { DocumentToolbar } from "@workspace/ui/components/tool/document-toolbar"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/ui/empty"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download, Highlighter } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Annotator } from "./annotator"
import { localizeEditor } from "./editor-labels"
import { MarkToolbar } from "./mark-toolbar"
import type { MarkState, Messages } from "./types"

const firstPage: ReaderState = {
  page: 1,
  total: 0,
  zoom: 100,
  current: 0,
  matches: 0,
  searching: false,
  query: "",
}
const initialMarks: MarkState = {
  tool: "select",
  canUndo: false,
  canRedo: false,
  hasSelection: false,
  settings: {
    highlightColor: "#fff066",
    textColor: "#000000",
    drawColor: "#000000",
    textSize: 10,
    strokeWidth: 1,
  },
}

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const container = useRef<HTMLDivElement>(null)
  const pending = useRef<AbortController | null>(null)
  const session = useRef<AbortController | null>(null)
  const exporting = useRef<AbortSignal | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [editor, setEditor] = useState<Annotator | null>(null)
  const [view, setView] = useState(firstPage)
  const [marks, setMarks] = useState(initialMarks)
  const [problem, setProblem] = useState<"openError" | "renderError">()
  const [save, setSave] = useState<"saving" | "saved" | "saveError">()
  const [waiting, setWaiting] = useState(false)
  const opening = waiting && !editor
  const saving = save === "saving"

  function showFile(file: File | null) {
    setFile(file)
    setEditor(null)
    setView(firstPage)
    setMarks(initialMarks)
    setProblem(undefined)
    setSave(undefined)
  }

  async function open(source: File, element: HTMLDivElement) {
    const request = new AbortController()
    const { signal } = request
    pending.current = request
    setWaiting(true)
    setProblem(undefined)
    try {
      const { openAnnotator } = await import("./annotator")
      signal.throwIfAborted()
      const next = await openAnnotator({
        file: source,
        container: element,
        signal,
        beforeMount: () => {
          session.current?.abort()
          session.current = request
          showFile(source)
        },
        onView: (next) => {
          if (signal.aborted) return
          setView((view) => ({ ...view, ...next }))
          if (next.page !== undefined) setProblem(undefined)
        },
        onMarks: (next) => {
          if (!signal.aborted) setMarks((marks) => ({ ...marks, ...next }))
        },
        onSettings: (settings) => {
          if (!signal.aborted)
            setMarks((marks) => ({
              ...marks,
              settings: { ...marks.settings, ...settings },
            }))
        },
        onRenderError: () => {
          if (!signal.aborted) setProblem("renderError")
        },
      })
      if (!signal.aborted) setEditor(next)
    } catch {
      if (!signal.aborted) {
        request.abort()
        setProblem("openError")
      }
    } finally {
      if (pending.current === request) {
        pending.current = null
        setWaiting(false)
      }
    }
  }

  function select(file: File | null) {
    pending.current?.abort()
    if (file && container.current) {
      void open(file, container.current)
    } else {
      session.current?.abort()
      showFile(null)
      setWaiting(false)
    }
  }

  useEffect(() => {
    const element = container.current
    return element ? localizeEditor(element, m) : undefined
  }, [m])

  useEffect(
    () => () => {
      pending.current?.abort()
      session.current?.abort()
    },
    []
  )

  async function download() {
    const signal = session.current?.signal
    if (
      !file ||
      !editor ||
      !signal ||
      signal.aborted ||
      exporting.current === signal
    )
      return
    exporting.current = signal
    setSave("saving")
    try {
      const bytes = await editor.save(signal)
      signal.throwIfAborted()
      downloadBlob(
        new Blob([Uint8Array.from(bytes)], { type: "application/pdf" }),
        `${file.name.replace(/\.pdf$/i, "")}-annotated.pdf`
      )
      setSave("saved")
    } catch {
      if (!signal.aborted) setSave("saveError")
    } finally {
      if (exporting.current === signal) exporting.current = null
    }
  }

  return (
    <DocumentWorkspace
      tool="annotate-pdf"
      file={file}
      onFile={select}
      accept="application/pdf,.pdf"
      active={Boolean(editor)}
      lang={lang}
      messages={m}
    >
      {problem && (
        <Alert variant="destructive" className="m-3 w-auto">
          <AlertDescription>{m[problem]}</AlertDescription>
        </Alert>
      )}
      {editor && (
        <>
          <DocumentToolbar
            messages={m}
            reader={editor.reader}
            state={view}
            actions={
              <Button
                type="button"
                className="ms-1 min-h-10 whitespace-normal max-sm:size-10 max-sm:p-0"
                title={m.download}
                disabled={saving}
                onClick={() => void download()}
              >
                {saving ? (
                  <Spinner aria-hidden="true" />
                ) : (
                  <Download aria-hidden="true" />
                )}
                <span className="max-sm:sr-only">{m.download}</span>
              </Button>
            }
          />
          <MarkToolbar
            editor={editor}
            state={marks}
            messages={m}
            disabled={saving}
          />
        </>
      )}
      {!file && !opening && (
        <Empty className="min-h-52 border-none p-6 sm:p-8">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Highlighter aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>{m.privacy}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
      <div
        className={
          editor
            ? "relative min-h-44 flex-1 bg-muted"
            : opening
              ? "relative h-52"
              : "hidden"
        }
      >
        <div
          ref={container}
          className="pdf-reader-container absolute inset-0 overflow-auto [&_.freeTextEditor_.internal]:[unicode-bidi:plaintext]"
          dir="ltr"
          role="region"
          aria-label={m.reader}
          inert={!editor || saving}
          // The native viewer supports keyboard scrolling and annotation controls.
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
        >
          <div className="pdfViewer" />
        </div>
        {opening && (
          <p
            role="status"
            className="absolute inset-0 flex items-center justify-center gap-2 bg-background p-6"
          >
            <Spinner aria-hidden="true" />
            {m.loading}
          </p>
        )}
      </div>
      {save === "saveError" && (
        <Alert variant="destructive">
          <AlertDescription>{m.saveError}</AlertDescription>
        </Alert>
      )}
      {save === "saved" && (
        <p role="status" className="sr-only">
          {m.saved}
        </p>
      )}
    </DocumentWorkspace>
  )
}
