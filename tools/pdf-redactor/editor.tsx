import { useMemo, useState } from "react"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Download,
  FileText,
  LoaderCircle,
  TriangleAlert,
  Upload,
} from "@workspace/ui/icons"
import { KeywordPanel, type KeywordQuery } from "./keyword-panel"
import { Preview } from "./preview"
import { Toolbar } from "./toolbar"
import type { ReactNode } from "react"
import type { PDFDocumentProxy } from "pdfjs-dist"
import type {
  KeywordMatch,
  Messages,
  Redactions,
  Region,
  SearchMark,
} from "./types"

export default function Editor({
  document,
  name,
  messages,
  lang,
  onChange,
  progress,
  onProgress,
}: {
  messages: Messages
  lang: string
  document: PDFDocumentProxy
  name: string
  onChange: () => void
  progress: number
  onProgress: (page: number) => void
}) {
  const [page, setPage] = useState(1)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState(false)
  const [redactions, setRedactions] = useState<Redactions>({})
  const [searching, setSearching] = useState(0)
  const [query, setQuery] = useState<KeywordQuery>({
    terms: "",
    matchCase: false,
  })
  const [search, setSearch] = useState<{
    query: KeywordQuery
    marks: SearchMark[]
  }>()
  const [focused, setFocused] = useState<{ region: Region }>()
  const [result, setResult] = useState<"downloaded" | "exportError">()
  const marks = search?.marks
  const outdated = Boolean(
    search &&
    (search.query.terms.trim() !== query.terms.trim() ||
      search.query.matchCase !== query.matchCase)
  )
  const selected = useMemo(() => {
    const pages: Record<number, Region[]> = {}
    for (const [number, regions] of Object.entries(redactions)) {
      if (regions?.length) pages[Number(number)] = [...regions]
    }
    for (const match of marks ?? []) {
      if (!match.included) continue
      const regions = (pages[match.page] ??= [])
      for (const region of match.regions) regions.push(region)
    }
    return pages
  }, [redactions, marks])
  const count = Object.values(selected).reduce(
    (sum, marks) => sum + (marks?.length ?? 0),
    0
  )
  const busy = progress > 0
  const exportStatus = messages.exporting
    .replace("{page}", String(progress))
    .replace("{total}", String(document.numPages))

  function addRegion(region: Region) {
    setRedactions((current) => ({
      ...current,
      [page]: [...(current[page] ?? []), region],
    }))
    setResult(undefined)
  }

  function undo() {
    setRedactions((current) => ({
      ...current,
      [page]: current[page]?.slice(0, -1) ?? [],
    }))
    setResult(undefined)
  }

  function changePage(number: number) {
    setPage(number)
    setFocused(undefined)
  }

  function viewMatch(match: KeywordMatch) {
    setPage(match.page)
    const region = match.regions[0]
    setFocused(region && { region })
  }

  async function download() {
    if (busy || searching || outdated || !count) return
    onProgress(1)
    setResult(undefined)
    try {
      const { exportPdf } = await import("./export-pdf")
      const bytes = await exportPdf(document, selected, onProgress)
      const url = URL.createObjectURL(
        new Blob([bytes.slice()], { type: "application/pdf" })
      )
      const link = window.document.createElement("a")
      link.href = url
      link.download = `${name.replace(/\.pdf$/i, "")}-redacted.pdf`
      link.click()
      window.setTimeout(() => URL.revokeObjectURL(url), 30_000)
      setResult("downloaded")
    } catch {
      setResult("exportError")
    } finally {
      onProgress(0)
    }
  }

  return (
    <>
      <div className="flex items-center justify-between gap-3 border-b px-4 py-3">
        <p className="flex min-w-0 items-center gap-2 text-sm font-medium">
          <FileText
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <bdi className="truncate" title={name}>
            {name}
          </bdi>
        </p>
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={busy}
          onClick={onChange}
        >
          <Upload aria-hidden="true" />
          {messages.changePdf}
        </Button>
      </div>
      <div className="space-y-3 border-b px-4 py-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm text-muted-foreground">
            {messages.exportNote}
          </p>
          <Button
            type="button"
            disabled={!count || busy || searching > 0 || outdated}
            onClick={() => void download()}
          >
            {busy ? (
              <LoaderCircle className="animate-spin" aria-hidden="true" />
            ) : (
              <Download aria-hidden="true" />
            )}
            {busy ? exportStatus : messages.download}
          </Button>
        </div>
        {busy && (
          <p className="sr-only" role="status">
            {exportStatus}
          </p>
        )}
        {result === "downloaded" && (
          <p className="text-sm text-muted-foreground" role="status">
            {messages.downloaded}
          </p>
        )}
        {result === "exportError" && <Problem>{messages.exportError}</Problem>}
      </div>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(16rem,19rem)]">
        <KeywordPanel
          pdf={document}
          messages={messages}
          lang={lang}
          exporting={busy}
          searching={searching}
          query={query}
          outdated={outdated}
          marks={marks}
          progress={setSearching}
          onQuery={(next) => {
            setQuery(next)
            setResult(undefined)
          }}
          onFound={(next) => {
            setSearch({ query, marks: next })
            setResult(undefined)
            setFocused(undefined)
          }}
          onMarks={(next) => {
            setSearch((current) =>
              current && next ? { ...current, marks: next } : undefined
            )
            setResult(undefined)
            if (!next?.length) setFocused(undefined)
          }}
          onPage={changePage}
          onView={viewMatch}
        />
        <div className="min-w-0">
          <Toolbar
            messages={messages}
            lang={lang}
            page={page}
            total={document.numPages}
            zoom={zoom}
            pan={pan}
            canUndo={Boolean(redactions[page]?.length)}
            busy={busy}
            onPage={changePage}
            onZoom={setZoom}
            onPan={setPan}
            onUndo={undo}
          />
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 text-sm">
            <p className="text-muted-foreground">
              {pan ? messages.panHint : messages.drawingHint}
            </p>
            <p className="tabular-nums" role="status">
              {messages.redactions.replace(
                "{count}",
                new Intl.NumberFormat(lang).format(count)
              )}
            </p>
          </div>
          <Preview
            key={page}
            document={document}
            page={page}
            zoom={zoom}
            pan={pan}
            regions={selected[page] ?? []}
            focused={focused}
            busy={busy}
            messages={messages}
            onRegion={addRegion}
          />
        </div>
      </div>
    </>
  )
}

export function Problem({ children }: { children: ReactNode }) {
  return (
    <Alert variant="destructive" role="alert">
      <TriangleAlert aria-hidden="true" />
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  )
}
