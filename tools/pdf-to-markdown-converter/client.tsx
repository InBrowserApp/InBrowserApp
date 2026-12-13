import { useEffect, useMemo, useRef, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { DocumentTextExport } from "@workspace/ui/components/tool/document-text-export"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@workspace/ui/components/ui/alert"
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@workspace/ui/components/ui/empty"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Label } from "@workspace/ui/components/ui/label"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FileText } from "@workspace/ui/icons"
import { markdown } from "./core/markdown"
import type en from "./messages/en.json"
import type { convert } from "./convert"
export type Messages = typeof en
type Result = Awaited<ReturnType<typeof convert>>

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [file, setFile] = useState<File | null>(null)
  const [state, setState] = useState<
    Result | { error: string } | { status: string } | null
  >(null)
  const active = useRef<AbortController | null>(null)
  useEffect(() => () => active.current?.abort(), [])
  const format = new Intl.NumberFormat(lang).format

  async function choose(next: File | null) {
    active.current?.abort()
    setFile(next)
    setState(null)
    if (!next) return
    if (
      !next.size ||
      (!/\.pdf$/i.test(next.name) && next.type !== "application/pdf")
    ) {
      setState({ error: m.invalid })
      return
    }
    const task = new AbortController()
    active.current = task
    setState({ status: m.opening })
    try {
      const { convert } = await import("./convert")
      const result = await convert(next, task.signal, (page, total) =>
        setState({
          status: m.reading
            .replace("{page}", format(page))
            .replace("{total}", format(total)),
        })
      )
      if (!task.signal.aborted)
        setState(result.pages.some(Boolean) ? result : { error: m.noText })
    } catch (reason) {
      if (task.signal.aborted) return
      const name = reason instanceof Error ? reason.name : ""
      setState({
        error:
          name === "PasswordException"
            ? m.protected
            : name === "InvalidPDFException"
              ? m.invalid
              : m.processingError,
      })
    } finally {
      if (active.current === task) active.current = null
    }
  }
  return (
    <DocumentWorkspace
      tool="pdf-to-markdown-converter"
      accept=".pdf,application/pdf"
      file={file}
      onFile={choose}
      messages={m}
      active={Boolean(state && "pages" in state)}
      minHeight={590}
    >
      {!file && (
        <Empty className="min-h-64">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FileText aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>{m.privacy}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
      {state && "error" in state && (
        <Alert variant="destructive">
          <AlertTitle>{m.error}</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}
      {state && "status" in state && (
        <p role="status" className="flex items-center justify-center gap-2 p-6">
          <Spinner aria-hidden="true" />
          {state.status}
        </p>
      )}
      {file && state && "pages" in state && (
        <Output result={state} name={file.name} messages={m} lang={lang} />
      )}
    </DocumentWorkspace>
  )
}

function Output({
  result,
  name,
  messages: m,
  lang,
}: {
  result: Result
  name: string
  messages: Messages
  lang: string
}) {
  const [markers, setMarkers] = useState(false)
  const text = useMemo(() => markdown(result.pages, markers), [result, markers])
  const blob = useMemo(
    () => new Blob([text], { type: "text/markdown;charset=utf-8" }),
    [text]
  )
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-auto">
      {result.skipped.length > 0 && (
        <p
          role="status"
          className="max-h-28 shrink-0 overflow-auto border-b bg-muted p-3 text-sm wrap-anywhere"
        >
          {m.skipped.replace(
            "{pages}",
            result.skipped.map(new Intl.NumberFormat(lang).format).join(", ")
          )}
        </p>
      )}
      {result.pages.length > 1 && (
        <Label className="flex shrink-0 items-center gap-2 border-b p-3">
          <Checkbox
            checked={markers}
            onCheckedChange={(value) => setMarkers(value === true)}
          />
          {m.markers}
        </Label>
      )}
      <div className="flex flex-1 flex-col">
        <DocumentTextExport
          key={String(markers)}
          text={text}
          blob={blob}
          filename={name.replace(/\.pdf$/i, "") + ".md"}
          messages={m}
        />
      </div>
      <p className="shrink-0 border-t p-3 text-sm text-muted-foreground">
        {m.notice}
      </p>
    </div>
  )
}
