import type { ReactNode } from "react"
import type { Conversation, Packet } from "./capture"
import type { Messages } from "./types"

const second = 1_000_000_000n

function fraction(nanoseconds: bigint) {
  return String(nanoseconds)
    .padStart(9, "0")
    .replace(/0{1,3}$/, "")
}

function relativeTime(time: bigint) {
  const value = time < 0 ? -time : time
  return `${time < 0 ? "−" : ""}${value / second}.${fraction(value % second)}`
}

export function absoluteTime(time: bigint) {
  const remainder = ((time % second) + second) % second
  const date = new Date(Number((time - remainder) / 1_000_000n))
  return Number.isNaN(date.getTime())
    ? relativeTime(time)
    : date.toISOString().replace(/\.000Z$/, `.${fraction(remainder)}Z`)
}

type Column<Row> = {
  label: string
  cell: (row: Row) => ReactNode
  className?: string
}

function CaptureTable<Row>({
  rows,
  columns,
  rowKey,
}: {
  rows: Row[]
  columns: Column<Row>[]
  rowKey: (row: Row) => string | number
}) {
  return (
    <table className="w-full text-sm">
      <thead className="sr-only sm:not-sr-only sm:sticky sm:top-0 sm:z-10">
        <tr className="border-b bg-muted">
          {columns.map(({ label, className = "" }) => (
            <th
              key={label}
              scope="col"
              className={`px-3 py-2 text-start font-medium ${className}`}
            >
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr
            key={rowKey(row)}
            className="grid grid-cols-2 items-baseline gap-x-3 border-b px-3 py-2 hover:bg-muted/40 sm:table-row"
          >
            {columns.map(({ label, cell, className = "" }) => (
              <td
                key={label}
                className={`min-w-0 py-1 sm:px-3 sm:py-2 ${className}`}
              >
                <span
                  aria-hidden="true"
                  className="me-2 text-xs text-muted-foreground sm:hidden"
                >
                  {label}
                </span>
                {cell(row)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function endpoint(value: string | null) {
  return (
    <bdi dir="ltr" className="font-mono text-[0.8125rem] break-all">
      {value ?? "—"}
    </bdi>
  )
}

type TableProps<Row> = {
  rows: Row[]
  number: Intl.NumberFormat
  messages: Messages
}

export function PacketTable({
  rows,
  number,
  firstTimestamp,
  messages: m,
}: TableProps<Packet> & { firstTimestamp: bigint | null }) {
  const fmt = (value: number) => (
    <bdi className="tabular-nums">{number.format(value)}</bdi>
  )
  const timestamp = (time: bigint | null) => (
    <bdi dir="ltr" className="font-mono text-xs">
      {time === null || firstTimestamp === null
        ? "—"
        : relativeTime(time - firstTimestamp)}
    </bdi>
  )
  return (
    <CaptureTable
      rows={rows}
      rowKey={(p) => p.number}
      columns={[
        {
          label: m.number,
          cell: (p) => fmt(p.number),
          className: "order-1 text-muted-foreground",
        },
        {
          label: m.time,
          cell: (p) => timestamp(p.time),
          className: "order-5",
        },
        {
          label: m.source,
          cell: (p) => endpoint(p.source),
          className: "order-3 col-span-2",
        },
        {
          label: m.destination,
          cell: (p) => endpoint(p.destination),
          className: "order-4 col-span-2",
        },
        {
          label: m.protocol,
          cell: (p) => <bdi>{p.protocol ?? m.unknown}</bdi>,
          className: "order-2 text-end sm:text-start",
        },
        {
          label: m.length,
          cell: (p) => fmt(p.length),
          className: "order-6 text-end",
        },
      ]}
    />
  )
}

export function ConversationTable({
  rows,
  number,
  messages: m,
}: TableProps<Conversation>) {
  const fmt = (value: number) => (
    <bdi className="tabular-nums">{number.format(value)}</bdi>
  )
  return (
    <CaptureTable
      rows={rows}
      rowKey={(c) => `${c.protocol}|${c.first}|${c.second}`}
      columns={[
        {
          label: m.endpointA,
          cell: (c) => endpoint(c.first),
          className: "order-2 col-span-2",
        },
        {
          label: m.endpointB,
          cell: (c) => endpoint(c.second),
          className: "order-3 col-span-2",
        },
        {
          label: m.protocol,
          cell: (c) => <bdi>{c.protocol ?? m.unknown}</bdi>,
          className: "order-1 col-span-2",
        },
        {
          label: m.packets,
          cell: (c) => fmt(c.packets),
          className: "order-4 text-end sm:text-start",
        },
        {
          label: m.bytes,
          cell: (c) => fmt(c.bytes),
          className: "order-5 text-end",
        },
      ]}
    />
  )
}
