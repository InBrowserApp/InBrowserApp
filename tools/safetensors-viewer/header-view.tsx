import { useEffect, useMemo, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/ui/table"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  ChevronLeft,
  ChevronRight,
  FileJson2,
  Layers,
  TriangleAlert,
} from "@workspace/ui/icons"
import type { SafetensorsHeader } from "./core/header"
import type { ReaderResponse } from "./header.worker"
import type Messages from "./messages/en.json"

const pageSize = 25
const metadataPreviewSize = 32_000

export function HeaderView({
  file,
  messages: m,
  lang,
}: {
  file: File
  messages: typeof Messages
  lang: string
}) {
  const [response, setResponse] = useState<ReaderResponse | null>(null)
  useEffect(() => {
    const worker = new Worker(new URL("./header.worker.ts", import.meta.url), {
      type: "module",
    })
    function finish(result: ReaderResponse) {
      worker.terminate()
      setResponse(result)
    }
    worker.onmessage = ({ data }: MessageEvent<ReaderResponse>) => finish(data)
    worker.onerror = () => finish({ status: "error" })
    worker.postMessage(file)
    return () => worker.terminate()
  }, [file])

  return (
    <div className="min-h-0 overflow-y-auto">
      {response?.status === "success" ? (
        <HeaderDetails header={response.header} messages={m} lang={lang} />
      ) : response?.status === "error" ? (
        <p role="alert" className="flex gap-2 p-4 text-sm text-destructive">
          <TriangleAlert
            className="mt-0.5 size-4 shrink-0"
            aria-hidden="true"
          />
          {m.error}
        </p>
      ) : (
        <p role="status" className="p-4 text-sm text-muted-foreground">
          {m.loading}
        </p>
      )}
    </div>
  )
}

function HeaderDetails({
  header,
  messages: m,
  lang,
}: {
  header: SafetensorsHeader
  messages: typeof Messages
  lang: string
}) {
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(0)
  const format = useMemo(() => new Intl.NumberFormat(lang), [lang])
  const { tensors, metadata } = header
  const matching = useMemo(() => {
    const query = search.trim().toLowerCase()
    return query
      ? tensors.filter(({ name }) => name.toLowerCase().includes(query))
      : tensors
  }, [search, tensors])
  const metadataJson = useMemo(
    () =>
      Object.keys(metadata).length ? JSON.stringify(metadata, null, 2) : "",
    [metadata]
  )
  const start = page * pageSize
  const end = Math.min(start + pageSize, matching.length)
  const columns = [m.name, m.dtype, m.shape, m.bytes]

  return (
    <>
      <section className="grid gap-3 p-3 sm:p-4">
        <h2 className="flex items-center gap-2 font-medium">
          <Layers className="size-4 shrink-0" aria-hidden="true" />
          {m.tensors}
        </h2>
        {tensors.length > 0 && (
          <Input
            type="search"
            aria-label={m.filter}
            placeholder={m.filter}
            value={search}
            className="sm:max-w-sm"
            onChange={(event) => {
              setSearch(event.target.value)
              setPage(0)
            }}
          />
        )}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p role="status" className="text-sm text-muted-foreground">
            {matching.length > 0
              ? m.range
                  .replace("{start}", format.format(start + 1))
                  .replace("{end}", format.format(end))
                  .replace("{total}", format.format(matching.length))
              : tensors.length > 0
                ? m.noMatches
                : m.noTensors}
          </p>
          {matching.length > pageSize && (
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="outline"
                disabled={page === 0}
                onClick={() => setPage(page - 1)}
              >
                <ChevronLeft
                  data-icon="inline-start"
                  className="rtl:rotate-180"
                  aria-hidden="true"
                />
                {m.previous}
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={end === matching.length}
                onClick={() => setPage(page + 1)}
              >
                {m.next}
                <ChevronRight
                  data-icon="inline-end"
                  className="rtl:rotate-180"
                  aria-hidden="true"
                />
              </Button>
            </div>
          )}
        </div>
        {matching.length > 0 && (
          <div className="min-w-0 overflow-hidden rounded-lg border">
            <Table
              aria-label={m.tensors}
              className="table-fixed [&_td]:px-1.5 sm:[&_td]:px-2 [&_th]:px-1.5 sm:[&_th]:px-2"
            >
              <colgroup>
                <col className="w-[46%]" />
                <col className="w-[19%]" />
                <col className="w-[20%]" />
                <col className="w-[15%]" />
              </colgroup>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  {columns.map((column, index) => (
                    <TableHead
                      key={column}
                      scope="col"
                      className={`text-xs wrap-anywhere whitespace-normal sm:text-sm ${index === columns.length - 1 ? "text-end" : "text-start"}`}
                    >
                      {column}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {matching
                  .slice(start, end)
                  .map(({ name, dtype, shape, start, end }) => (
                    <TableRow key={name}>
                      <TableCell className="font-mono text-xs wrap-anywhere whitespace-normal">
                        <bdi dir="ltr">{name}</bdi>
                      </TableCell>
                      <TableCell className="font-mono text-xs wrap-anywhere whitespace-normal">
                        <bdi dir="ltr">{dtype}</bdi>
                      </TableCell>
                      <TableCell className="font-mono text-xs wrap-anywhere whitespace-normal">
                        <bdi dir="ltr">[{shape.join(", ")}]</bdi>
                      </TableCell>
                      <TableCell className="text-end text-xs wrap-anywhere whitespace-normal tabular-nums">
                        {format.format(end - start)}
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>
      <section className="grid gap-3 border-t p-3 sm:p-4">
        <h2 className="flex items-center gap-2 font-medium">
          <FileJson2 className="size-4 shrink-0" aria-hidden="true" />
          {m.metadata}
        </h2>
        {metadataJson ? (
          <>
            <Textarea
              aria-label={m.metadata}
              readOnly
              value={metadataJson.slice(0, metadataPreviewSize)}
              dir="ltr"
              className="h-32 resize-y font-mono"
            />
            {metadataJson.length > metadataPreviewSize && (
              <p className="text-sm text-muted-foreground">{m.preview}</p>
            )}
            <ToolCopyButton
              className="justify-self-start"
              value={metadataJson}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.copyFailed}
            />
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{m.noMetadata}</p>
        )}
      </section>
    </>
  )
}
