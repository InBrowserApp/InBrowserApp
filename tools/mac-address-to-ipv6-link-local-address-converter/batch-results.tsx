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
            <Table className="table-fixed">
              <TableHeader>
                <TableRow>
                  <TableHead
                    className="w-12 wrap-anywhere whitespace-normal"
                    scope="col"
                  >
                    {messages.lineLabel}
                  </TableHead>
                  <TableHead
                    className="w-[36%] wrap-anywhere whitespace-normal"
                    scope="col"
                  >
                    {messages.macLabel}
                  </TableHead>
                  <TableHead
                    className="wrap-anywhere whitespace-normal"
                    scope="col"
                  >
                    {messages.resultLabel}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map(({ line, mac, ipv6 }) => (
                  <TableRow key={line}>
                    <TableCell className="text-muted-foreground tabular-nums">
                      {line}
                    </TableCell>
                    <TableCell className="font-mono wrap-anywhere whitespace-normal">
                      <bdi dir="ltr">{mac}</bdi>
                    </TableCell>
                    <TableCell className="wrap-anywhere whitespace-normal">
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
