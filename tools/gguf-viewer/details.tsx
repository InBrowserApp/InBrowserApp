import { useMemo, useState, type ReactNode } from "react"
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import { ChevronLeft, ChevronRight } from "@workspace/ui/icons"
import type English from "./messages/en.json"
import type { HeaderResponse } from "./read.worker"

type Messages = typeof English
type Header = NonNullable<HeaderResponse>
const pageSize = 20

export function HeaderDetails({
  header,
  messages: m,
  language,
}: {
  header: Header
  messages: Messages
  language: string
}) {
  const number = new Intl.NumberFormat(language)
  const fields = [
    [m.architecture, header.architecture || m.notDeclared],
    [m.fileType, header.fileType || m.notDeclared],
    [m.tensorElements, number.format(header.elements)],
    [
      m.formatVersion,
      `v${number.format(header.version)} · ${header.little ? m.littleEndian : m.bigEndian}`,
    ],
  ] as const

  return (
    <div className="min-h-0 overflow-y-auto">
      <div className="grid gap-3 border-b p-4">
        {header.name && (
          <h2 className="font-medium wrap-anywhere">
            <bdi>{header.name}</bdi>
          </h2>
        )}
        <dl className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
          {fields.map(([label, value]) => (
            <div className="min-w-0" key={label}>
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="mt-1 font-medium wrap-anywhere">
                <bdi>{value}</bdi>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <Tabs
        className="min-w-0 p-4"
        defaultValue="tensors"
        dir={language === "ar" || language === "he" ? "rtl" : "ltr"}
      >
        <TabsList variant="line" className="min-h-11 max-w-full">
          <TabsTrigger className="px-2.5" value="tensors">
            {m.tensors}{" "}
            <bdi className="text-xs text-muted-foreground">
              {number.format(header.tensors.length)}
            </bdi>
          </TabsTrigger>
          <TabsTrigger className="px-2.5" value="metadata">
            {m.metadata}{" "}
            <bdi className="text-xs text-muted-foreground">
              {number.format(header.metadata.length)}
            </bdi>
          </TabsTrigger>
        </TabsList>
        <TabsContent
          value="tensors"
          forceMount
          className="data-[state=inactive]:hidden"
        >
          <HeaderTable
            rows={header.tensors}
            rowKey={tensorName}
            title={m.tensors}
            filter={m.filterTensors}
            columns={[m.tensorName, m.shape, m.type]}
            render={(tensor) => [
              <bdi key="name" dir="auto">
                {tensor.name}
              </bdi>,
              <bdi key="shape" dir="ltr">
                [{tensor.shape.join(", ")}]
              </bdi>,
              <bdi key="type" dir="ltr">
                {tensor.type}
              </bdi>,
            ]}
            messages={m}
            number={number}
          />
        </TabsContent>
        <TabsContent
          value="metadata"
          forceMount
          className="data-[state=inactive]:hidden"
        >
          <HeaderTable
            rows={header.metadata}
            rowKey={metadataKey}
            title={m.metadata}
            filter={m.filterMetadata}
            columns={[m.key, m.type, m.value]}
            render={({ key, type, value }) => [
              <bdi key="key" dir="ltr">
                {key}
              </bdi>,
              <div key="type">
                <bdi dir="ltr">{type}</bdi>
                {"itemType" in value && (
                  <span className="block text-muted-foreground">
                    <bdi dir="ltr">{value.itemType}</bdi>
                  </span>
                )}
              </div>,
              "scalar" in value ? (
                <bdi key="value" dir="auto">
                  {scalarText(value.scalar) || '""'}
                </bdi>
              ) : (
                <div key="value">
                  <p className="font-sans text-muted-foreground">
                    {m.arrayItems.replace(
                      "{count}",
                      number.format(value.count)
                    )}
                  </p>
                  {value.preview.length > 0 && (
                    <bdi dir="auto">
                      [
                      {value.preview
                        .map((entry) =>
                          typeof entry === "string"
                            ? JSON.stringify(entry)
                            : scalarText(entry)
                        )
                        .join(", ")}
                      {value.count > value.preview.length ? ", …" : ""}]
                    </bdi>
                  )}
                </div>
              ),
            ]}
            messages={m}
            number={number}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}

const tensorName = (row: Header["tensors"][number]) => row.name
const metadataKey = (row: Header["metadata"][number]) => row.key

function scalarText(value: unknown) {
  return Object.is(value, -0) ? "-0" : String(value)
}

function HeaderTable<T>({
  rows,
  rowKey,
  title,
  filter,
  columns,
  render,
  messages: m,
  number,
}: {
  rows: T[]
  rowKey: (row: T) => string
  title: string
  filter: string
  columns: [string, string, string]
  render: (row: T) => ReactNode[]
  messages: Messages
  number: Intl.NumberFormat
}) {
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(0)
  const matching = useMemo(() => {
    const query = search.trim().toLowerCase()
    return query
      ? rows.filter((row) => rowKey(row).toLowerCase().includes(query))
      : rows
  }, [rows, rowKey, search])
  const start = page * pageSize
  const end = Math.min(start + pageSize, matching.length)

  return (
    <section className="grid gap-3 pt-2">
      {rows.length > 0 && (
        <Input
          type="search"
          aria-label={filter}
          placeholder={filter}
          value={search}
          className="min-h-10 sm:max-w-sm"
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
                .replace("{start}", number.format(start + 1))
                .replace("{end}", number.format(end))
                .replace("{total}", number.format(matching.length))
            : rows.length
              ? m.noMatches
              : m.noRows}
        </p>
        {matching.length > pageSize && (
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={!page}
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
              variant="outline"
              size="sm"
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
        <div className="min-w-0 overflow-hidden rounded-md border">
          <Table
            aria-label={title}
            className="table-fixed [&_td]:px-2 [&_th]:px-2"
          >
            <colgroup>
              <col className="w-[44%]" />
              <col className="w-[22%]" />
              <col className="w-[34%]" />
            </colgroup>
            <TableHeader className="bg-muted/50">
              <TableRow>
                {columns.map((column) => (
                  <TableHead
                    key={column}
                    scope="col"
                    className="text-xs wrap-anywhere whitespace-normal sm:text-sm"
                  >
                    {column}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {matching.slice(start, end).map((row) => (
                <TableRow key={rowKey(row)}>
                  {render(row).map((cell, index) => (
                    <TableCell
                      key={columns[index]}
                      className="align-top font-mono text-xs wrap-anywhere whitespace-pre-wrap"
                    >
                      {cell}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </section>
  )
}
