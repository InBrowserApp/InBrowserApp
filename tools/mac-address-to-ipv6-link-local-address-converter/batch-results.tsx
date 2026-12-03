import { useMemo } from "react"

import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/ui/table"

import { convertMacBatch, serializeMacBatch } from "./core/batch"
import type englishMessages from "./messages/en.json"

export function BatchResults({
  input,
  networkInterface,
  messages,
}: {
  input: string
  networkInterface: string
  messages: typeof englishMessages
}) {
  const rows = useMemo(
    () => convertMacBatch(input, networkInterface),
    [input, networkInterface]
  )
  const converted = rows.filter((row) => row.ipv6 !== null).length
  const csv = useMemo(() => {
    const content = serializeMacBatch(rows)
    return content
      ? new Blob([content], { type: "text/csv;charset=utf-8" })
      : null
  }, [rows])

  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle>{messages.batchResults}</CardTitle>
        {rows.length > 0 && (
          <CardDescription role="status">
            {messages.batchSummary
              .replace("{converted}", String(converted))
              .replace("{total}", String(rows.length))}
          </CardDescription>
        )}
        {csv && (
          <CardAction>
            <DocumentDownload
              file={csv}
              filename="mac-to-ipv6.csv"
              label={messages.downloadCsvLabel}
            />
          </CardAction>
        )}
      </CardHeader>
      <CardContent>
        {rows.length === 0 ? (
          <p className="text-sm text-muted-foreground">{messages.batchEmpty}</p>
        ) : (
          <div className="overflow-hidden rounded-lg border">
            <Table role="table" className="table-fixed max-sm:block">
              <TableHeader role="rowgroup" className="max-sm:sr-only">
                <TableRow role="row">
                  <TableHead
                    role="columnheader"
                    className="w-16 text-start wrap-anywhere whitespace-normal"
                    scope="col"
                  >
                    {messages.lineLabel}
                  </TableHead>
                  <TableHead
                    role="columnheader"
                    className="w-[36%] text-start wrap-anywhere whitespace-normal"
                    scope="col"
                  >
                    {messages.macLabel}
                  </TableHead>
                  <TableHead
                    role="columnheader"
                    className="text-start wrap-anywhere whitespace-normal"
                    scope="col"
                  >
                    {messages.resultLabel}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody role="rowgroup" className="max-sm:block">
                {rows.map(({ line, mac, ipv6 }) => (
                  <TableRow
                    key={line}
                    role="row"
                    className="max-sm:grid max-sm:grid-cols-[2.5rem_minmax(0,1fr)]"
                  >
                    <TableCell
                      role="cell"
                      className="text-muted-foreground tabular-nums max-sm:row-span-2 max-sm:wrap-anywhere max-sm:whitespace-normal"
                    >
                      {line}
                    </TableCell>
                    <TableCell
                      role="cell"
                      className="font-mono wrap-anywhere whitespace-normal max-sm:pb-0"
                    >
                      <bdi dir="ltr">{mac}</bdi>
                    </TableCell>
                    <TableCell
                      role="cell"
                      className="wrap-anywhere whitespace-normal max-sm:pt-1"
                    >
                      {ipv6 === null ? (
                        <span className="text-destructive">
                          {messages.invalidAddress}
                        </span>
                      ) : (
                        <bdi dir="ltr" className="font-mono">
                          {ipv6}
                        </bdi>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
