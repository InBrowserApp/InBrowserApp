import { useEffect, useRef, useState } from "react"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Toolbar } from "./toolbar"
import type { Messages, Reply, Request, ScoreInfo, ScorePage } from "./types"

type Preview = ScorePage | "pageError" | "partUnavailable"

function PageImage({
  svg,
  label,
  error,
  zoom,
}: {
  svg: string
  label: string
  error: string
  zoom: number
}) {
  const [url, setUrl] = useState("")
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    setFailed(false)
    const object = URL.createObjectURL(
      new Blob([svg], { type: "image/svg+xml" })
    )
    setUrl(object)
    return () => URL.revokeObjectURL(object)
  }, [svg])
  if (failed)
    return (
      <p role="alert" className="p-4 text-sm text-destructive">
        {error}
      </p>
    )
  return url ? (
    <img
      src={url}
      alt={label}
      onError={() => setFailed(true)}
      className="mx-auto max-w-none bg-white"
      style={{ width: `min(${zoom}%, ${(880 * zoom) / 100}px)` }}
    />
  ) : null
}

export default function Viewer({
  file,
  lang,
  messages: m,
  onReady,
}: {
  file: File
  lang: string
  messages: Messages
  onReady: (file: File | null) => void
}) {
  const worker = useRef<Worker | null>(null)
  const request = useRef(0)
  const viewport = useRef<HTMLDivElement>(null)
  const [info, setInfo] = useState<ScoreInfo | "invalid">()
  const [preview, setPreview] = useState<Preview>()
  const [part, setPart] = useState(-1)
  const [page, setPage] = useState(0)
  const [count, setCount] = useState(0)
  const [zoom, setZoom] = useState(100)

  useEffect(() => {
    let reader: Worker | undefined
    let timer: number | undefined
    function fail() {
      reader?.terminate()
      worker.current = null
      window.clearTimeout(timer)
      setInfo("invalid")
      onReady(null)
    }
    try {
      reader = new Worker(new URL("./score.worker.ts", import.meta.url), {
        type: "module",
      })
      worker.current = reader
      timer = window.setTimeout(fail, 90000)
      reader.onerror = fail
      reader.onmessage = ({ data }: MessageEvent<Reply>) => {
        if (worker.current !== reader) return
        if (data.type === "invalid") fail()
        else if (data.type === "opened") {
          window.clearTimeout(timer)
          setInfo(data.info)
          setPreview(data.preview)
          setCount(data.preview.pages)
          onReady(file)
        } else if (data.id === request.current) {
          setPreview(data.preview)
          if (typeof data.preview === "object") setCount(data.preview.pages)
        }
      }
      reader.postMessage({ type: "open", file } satisfies Request)
    } catch {
      fail()
    }
    return () => {
      worker.current = null
      window.clearTimeout(timer)
      reader?.terminate()
    }
  }, [file, onReady])

  function show(nextPart: number, nextPage: number) {
    if (part === nextPart && page === nextPage) return
    setPart(nextPart)
    setPage(nextPage)
    if (part !== nextPart) setCount(0)
    setPreview(undefined)
    if (viewport.current) viewport.current.scrollTop = 0
    const id = ++request.current
    worker.current?.postMessage({
      type: "page",
      id,
      part: nextPart,
      page: nextPage,
    } satisfies Request)
  }

  if (info === "invalid") {
    return (
      <Alert variant="destructive">
        <AlertDescription>{m.invalid}</AlertDescription>
      </Alert>
    )
  }

  const pageLabel = m.pageLabel.replace(
    "{page}",
    new Intl.NumberFormat(lang).format(page + 1)
  )
  return (
    <>
      {info && (
        <Toolbar
          info={info}
          lang={lang}
          messages={m}
          part={part}
          page={page}
          count={count}
          zoom={zoom}
          onPart={(next) => show(next, 0)}
          onPage={(next) => show(part, next)}
          onZoom={setZoom}
        />
      )}
      <div
        ref={viewport}
        role="region"
        aria-label={m.score}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The score can be scrolled by keyboard.
        tabIndex={info ? 0 : undefined}
        dir="ltr"
        className="min-h-0 flex-1 overflow-auto overscroll-contain bg-muted/50 p-2 outline-offset-[-3px] focus-visible:outline-2 focus-visible:outline-ring sm:p-4"
      >
        {preview === undefined ? (
          <p
            role="status"
            className="flex items-center justify-center gap-2 p-5 text-sm"
          >
            <Spinner aria-hidden="true" />
            {m.loading}
          </p>
        ) : typeof preview === "string" ? (
          <Alert variant="destructive">
            <AlertDescription>{m[preview]}</AlertDescription>
          </Alert>
        ) : (
          <PageImage
            svg={preview.svg}
            label={pageLabel}
            error={m.pageError}
            zoom={zoom}
          />
        )}
      </div>
    </>
  )
}
