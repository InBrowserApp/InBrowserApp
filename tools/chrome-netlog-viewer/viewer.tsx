import { useEffect, useMemo, useRef, useState } from "react"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { SourceDetails } from "./details"
import { SourceList } from "./sources"
import { fileLimit, pageSize } from "./types"
import type { Messages, Request, Response, SourcePage } from "./types"

type Opened = Extract<Response, { kind: "opened" | "error" }>

export function Viewer({
  file,
  lang,
  onReady,
  messages: m,
}: {
  file: File
  lang: string
  onReady: (file: File | null) => void
  messages: Messages
}) {
  const worker = useRef<Worker>(null)
  const [state, setState] = useState<Opened>()
  const [selection, setSelection] = useState<{
    key: string
    page: number
    focusIndex?: number
  }>()
  const [detail, setDetail] = useState<SourcePage>()
  const number = useMemo(() => new Intl.NumberFormat(lang), [lang])

  useEffect(() => {
    let reader: Worker | undefined
    function stop() {
      if (!reader) return
      reader.onmessage = null
      reader.onerror = null
      reader.terminate()
      worker.current = null
    }
    function fail(reason: "invalid" | "tooLarge") {
      stop()
      setState({ kind: "error", reason })
      onReady(null)
    }
    try {
      reader = new Worker(new URL("./netlog.worker.ts", import.meta.url), {
        type: "module",
      })
      worker.current = reader
      reader.onmessage = ({ data }: MessageEvent<Response>) => {
        if (data.kind === "error") fail(data.reason)
        else if (data.kind === "opened") {
          setState(data)
          onReady(file)
        } else setDetail(data)
      }
      reader.onerror = () => fail("invalid")
      reader.postMessage({ kind: "open", file } satisfies Request)
    } catch {
      fail("invalid")
    }
    return stop
  }, [file, onReady])

  function show(key: string, page = 0, focusIndex?: number) {
    setSelection({ key, page, focusIndex })
    worker.current?.postMessage({
      kind: "details",
      key,
      page,
    } satisfies Request)
  }

  if (!state)
    return (
      <p
        role="status"
        className="flex items-center justify-center gap-2 p-5 text-sm"
      >
        <Spinner aria-hidden="true" />
        {m.loading}
      </p>
    )
  if (state.kind === "error")
    return (
      <Alert variant="destructive">
        <AlertDescription>
          {m[state.reason].replace("{limit}", number.format(fileLimit))}
        </AlertDescription>
      </Alert>
    )
  const source = state.sources.find((item) => item.key === selection?.key)
  const events =
    detail?.key === selection?.key && detail?.page === selection?.page
      ? detail?.events
      : undefined

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <p className="shrink-0 border-b px-3 py-2 text-sm text-muted-foreground tabular-nums">
        {m.summary
          .replace("{events}", number.format(state.count))
          .replace("{sources}", number.format(state.sources.length))}
      </p>
      <SourceList
        sources={state.sources}
        hidden={Boolean(source)}
        number={number}
        onSelect={(key, index) =>
          show(key, Math.floor((index ?? 0) / pageSize), index)
        }
        messages={m}
      />
      {source && selection && (
        <SourceDetails
          key={source.key}
          source={source}
          events={events}
          page={selection.page}
          focusIndex={selection.focusIndex}
          number={number}
          onPage={(page) => show(source.key, page)}
          onRelated={show}
          onBack={() => setSelection(undefined)}
          messages={m}
        />
      )}
    </div>
  )
}
