import { useEffect, useState } from "react"
import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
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
import {
  Presentation,
  Folder,
  ChevronLeft,
  ChevronRight,
} from "@workspace/ui/icons"
import { ConversionError, limit, type Layout } from "./types"
import type { Messages, Result } from "./types"

function pageLabel(
  template: string,
  lang: string,
  page: number,
  total: number
) {
  return template
    .replace("{page}", page.toLocaleString(lang))
    .replace("{total}", total.toLocaleString(lang))
}

const extension = /\.pdf$/i
type State =
  | { status: "working"; message: string }
  | { status: "error"; message: string }
  | { status: "ready"; result: Result }

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [layout, setLayout] = useState<Layout>("match")
  const [index, setIndex] = useState(0)
  const [job, setJob] = useState<(State & { file: File }) | null>(null)
  const file = job?.file ?? null

  function chooseFile(file: File | null) {
    setIndex(0)
    setJob(file ? { file, status: "working", message: m.opening } : null)
  }

  useEffect(() => {
    if (!file) return
    const update = (state: State) =>
      setJob((current) =>
        current?.file === file ? { file, ...state } : current
      )
    if (file.size > limit) {
      update({ status: "error", message: m.limit })
      return
    }
    if (!file.size || !extension.test(file.name)) {
      update({ status: "error", message: m.invalid })
      return
    }
    const controller = new AbortController()
    const { signal } = controller

    void import("./convert")
      .then(async ({ convert }) => {
        signal.throwIfAborted()
        const result = await convert(
          file,
          layout,
          signal,
          (progress) => {
            const message =
              progress === "saving"
                ? m.saving
                : pageLabel(m.packing, lang, progress.page, progress.total)
            update({ status: "working", message })
          },
          (page, total) => pageLabel(m.slide, lang, page, total)
        )
        update({ status: "ready", result })
      })
      .catch((reason: unknown) => {
        if (signal.aborted) return
        const error = reason instanceof ConversionError ? reason : null
        update({
          status: "error",
          message: error
            ? m[error.code].replace(
                "{page}",
                (error.page ?? 0).toLocaleString(lang)
              )
            : m.invalid,
        })
      })
    return () => controller.abort()
  }, [file, lang, m, layout])

  const slideLabel =
    job?.status === "ready"
      ? pageLabel(m.slide, lang, index + 1, job.result.images.length)
      : ""
  return (
    <div className="grid min-w-0 gap-3 [overflow-wrap:anywhere]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="min-w-0 flex-1 basis-72 text-sm text-muted-foreground">
          {m.hint}
        </p>
        <label className="flex max-w-full flex-wrap items-center gap-2 text-sm font-medium">
          {m.format}
          <select
            className="h-11 max-w-full rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
            value={layout}
            disabled={job?.status === "working"}
            onChange={(e) => {
              setLayout(e.target.value as Layout)
              chooseFile(file)
            }}
          >
            <option value="match">{m.match}</option>
            <option value="wide">{m.wide}</option>
          </select>
        </label>
      </div>
      <DocumentWorkspace
        lang={lang}
        tool="pdf-to-pptx-converter"
        file={file}
        fitContent
        onFile={(next) => {
          if (next !== file) chooseFile(next)
        }}
        accept=".pdf,application/pdf"
        active={false}
        messages={job?.status === "working" ? { ...m, clear: m.cancel } : m}
        renderEmpty={(open) => (
          <Empty className="min-h-60 bg-muted/30">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Presentation aria-hidden="true" />
              </EmptyMedia>
              <Button data-file-open className="min-h-11 px-4" onClick={open}>
                <Folder data-icon="inline-start" aria-hidden="true" />
                {m.open}
              </Button>
            </EmptyHeader>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>{m.privacy}</EmptyDescription>
          </Empty>
        )}
      >
        {job?.status === "working" ? (
          <p
            role="status"
            className="flex min-h-28 items-center justify-center gap-2 p-4 text-sm"
          >
            <Spinner className="shrink-0" />
            {job.message}
          </p>
        ) : null}
        {job?.status === "error" ? (
          <Alert variant="destructive" className="rounded-none border-0">
            <AlertTitle>{m.error}</AlertTitle>
            <AlertDescription>{job.message}</AlertDescription>
          </Alert>
        ) : null}
        {job?.status === "ready" ? (
          <div className="grid min-w-0 gap-4 p-4">
            <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-between">
              <div className="flex items-center gap-2">
                {job.result.images.length > 1 && (
                  <DocumentIconButton
                    variant="outline"
                    label={m.previous}
                    disabled={!index}
                    onClick={() => setIndex(index - 1)}
                  >
                    <ChevronLeft className="rtl:rotate-180" />
                  </DocumentIconButton>
                )}
                <span role="status" className="text-sm tabular-nums">
                  {slideLabel}
                </span>
                {job.result.images.length > 1 && (
                  <DocumentIconButton
                    variant="outline"
                    label={m.next}
                    disabled={index === job.result.images.length - 1}
                    onClick={() => setIndex(index + 1)}
                  >
                    <ChevronRight className="rtl:rotate-180" />
                  </DocumentIconButton>
                )}
              </div>
              <DocumentDownload
                file={job.result.file}
                filename={job.file.name.replace(extension, ".pptx")}
                label={m.download}
              />
            </div>
            <img
              alt={slideLabel}
              className="mx-auto block h-auto w-full border bg-white object-contain"
              style={{
                aspectRatio: job.result.ratio,
                maxWidth: `${job.result.ratio * 60}vh`,
              }}
              src={job.result.images[index]}
            />
          </div>
        ) : null}
      </DocumentWorkspace>
    </div>
  )
}
