import { useEffect, useRef, useState } from "react"
import type { ReactNode } from "react"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import { ChevronLeft, ChevronRight } from "@workspace/ui/icons"
import { DataTable, SchemaTable } from "./tables"
import type { Failure, Info, Messages, Request, Response, Rows } from "./types"

type Page = { info: Info; index: number; rows: Rows }

export default function Viewer({
  file,
  lang,
  loading,
  messages: m,
  onReady,
}: {
  file: File
  lang: string
  loading: ReactNode
  messages: Messages
  onReady: (file: File | null) => void
}) {
  const worker = useRef<Worker | null>(null)
  const [page, setPage] = useState<Page | Failure>()
  const [paging, setPaging] = useState(false)

  useEffect(() => {
    let reader: Worker | undefined
    function fail(reason: Failure) {
      reader?.terminate()
      worker.current = null
      setPage(reason)
      onReady(null)
    }
    try {
      reader = new Worker(new URL("./reader.worker.ts", import.meta.url), {
        type: "module",
      })
      worker.current = reader
      reader.onmessage = ({ data }: MessageEvent<Response>) => {
        if (worker.current !== reader) return
        if (data.type === "error") fail(data.reason)
        else if (data.type === "open") {
          setPage({ info: data.info, index: 0, rows: data.rows })
          onReady(file)
        } else {
          setPage((current) =>
            typeof current === "object"
              ? { ...current, index: data.index, rows: data.rows }
              : current
          )
          setPaging(false)
        }
      }
      reader.onerror = () => {
        if (worker.current === reader) fail("invalid")
      }
      reader.postMessage({ type: "open", file } satisfies Request)
    } catch {
      fail("invalid")
    }
    return () => {
      reader?.terminate()
      worker.current = null
    }
  }, [file, onReady])

  function changePage(index: number) {
    setPaging(true)
    worker.current?.postMessage({ type: "page", index } satisfies Request)
  }

  if (typeof page === "string")
    return (
      <Alert variant="destructive">
        <AlertDescription>{m[page]}</AlertDescription>
      </Alert>
    )
  if (!page) return loading

  const { info, index, rows } = page
  const start = index * info.pageSize
  const end = start + rows.length
  const number = new Intl.NumberFormat(lang)
  return (
    <Tabs
      defaultValue="data"
      dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
      className="min-h-0 flex-1 gap-0"
    >
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b px-3 py-2">
        <TabsList>
          <TabsTrigger value="data">{m.data}</TabsTrigger>
          <TabsTrigger value="schema">{m.schema}</TabsTrigger>
        </TabsList>
        <p className="text-sm text-muted-foreground tabular-nums">
          {m.summary
            .replace("{rows}", number.format(info.count))
            .replace("{columns}", number.format(info.fields.length))}
        </p>
      </div>
      <TabsContent
        value="data"
        className="flex min-h-0 flex-1 flex-col"
        aria-busy={paging}
      >
        {info.count ? (
          <>
            <DataTable
              fields={info.fields}
              rows={rows}
              start={start}
              number={number}
              messages={m}
            />
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t px-3 py-2">
              <p
                role="status"
                className="text-sm text-muted-foreground tabular-nums"
              >
                {m.range
                  .replace("{first}", number.format(start + 1))
                  .replace("{last}", number.format(end))
                  .replace("{total}", number.format(info.count))}
              </p>
              <div className="flex items-center gap-1.5">
                <Button
                  size="icon-sm"
                  variant="outline"
                  aria-label={m.previous}
                  title={m.previous}
                  disabled={paging || index === 0}
                  onClick={() => changePage(index - 1)}
                >
                  <ChevronLeft aria-hidden="true" className="rtl:rotate-180" />
                </Button>
                <Button
                  size="icon-sm"
                  variant="outline"
                  aria-label={m.next}
                  title={m.next}
                  disabled={paging || end >= info.count}
                  onClick={() => changePage(index + 1)}
                >
                  <ChevronRight aria-hidden="true" className="rtl:rotate-180" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <p className="p-5 text-sm text-muted-foreground">{m.empty}</p>
        )}
      </TabsContent>
      <TabsContent value="schema" className="flex min-h-0 flex-1 flex-col">
        <SchemaTable fields={info.fields} messages={m} />
      </TabsContent>
    </Tabs>
  )
}
