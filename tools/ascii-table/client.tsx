import { useEffect, useId, useRef, useState } from "react"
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
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { RotateCcw } from "@workspace/ui/icons"
import { groups, lookup, type Group } from "./core/ascii"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function AsciiTable({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const search = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState("")
  const [group, setGroup] = useState<Group>("all")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const rows = lookup(query, group, m.names, lang)
  const fields = [
    ["code", m.decimal],
    ["hex", m.hex],
    ["octal", m.octal],
    ["binary", m.binary],
  ] as const
  const columns = [m.character, ...fields.map(([, label]) => label)]
  const copy = () =>
    [
      columns.join("\t"),
      ...rows.map((row) => {
        // Quote-aware TSV readers treat a bare double quote as an open field.
        const character = row.character === '"' ? '""""' : row.character
        return [character, ...fields.map(([field]) => row[field])].join("\t")
      }),
    ].join("\n")
  const button = "h-auto min-h-10 max-w-full whitespace-normal"
  return (
    <div className="grid min-w-0 gap-3 [overflow-wrap:anywhere]">
      <div className="grid min-w-0 items-end gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(10rem,30%)]">
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.search}
          <Input
            ref={search}
            className="h-11 font-normal md:text-base"
            dir="auto"
            type="search"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder={m.placeholder}
            aria-describedby={id}
            value={query}
            disabled={!ready}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <p
          id={id}
          className="text-sm text-muted-foreground sm:col-span-2 sm:row-start-2"
        >
          {m.hint}
        </p>
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.group}
          <select
            value={group}
            disabled={!ready}
            className="h-11 min-w-0 rounded-md border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
            onChange={(e) => setGroup(e.target.value as Group)}
          >
            {groups.map((g) => (
              <option key={g} value={g}>
                {m[g]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="me-auto text-sm" role="status">
          {m.matches} · {rows.length.toLocaleString(lang)}
        </span>
        <Button
          variant="ghost"
          size="sm"
          className={button}
          disabled={!query && group === "all"}
          onClick={() => {
            setGroup("all")
            setQuery("")
            search.current?.focus()
          }}
        >
          <RotateCcw />
          {m.clear}
        </Button>
        <ToolCopyButton
          key={group + query}
          value={copy}
          disabled={!ready || !rows.length}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className={button}
        />
      </div>
      {rows.length ? (
        <div
          key={group + query}
          role="region"
          aria-label={m.matches}
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling in browsers that skip scroll containers.
          tabIndex={0}
          className="max-h-[min(60vh,36rem)] min-w-0 overflow-auto rounded-xl border focus-visible:outline-2 focus-visible:outline-ring [&>div]:overflow-visible"
        >
          <Table className="tabular-nums max-sm:text-xs max-sm:[&_td]:px-1 max-sm:[&_th]:px-1">
            <TableHeader className="sticky top-0 z-10 bg-muted">
              <TableRow>
                {columns.map((col) => (
                  <TableHead key={col} scope="col" className="text-start">
                    {col}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.code}>
                  <TableCell className="whitespace-normal">
                    <div className="flex min-w-20 flex-wrap items-baseline gap-x-2 sm:min-w-24">
                      <bdi
                        dir="ltr"
                        className="min-w-9 font-mono font-semibold"
                      >
                        {row.character}
                      </bdi>
                      {row.symbol && (
                        <span className="text-muted-foreground">
                          {m.names[row.symbol]}
                        </span>
                      )}
                    </div>
                  </TableCell>
                  {fields.map(([field]) => (
                    <TableCell key={field} className="font-mono">
                      <bdi dir="ltr">{row[field]}</bdi>
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <p className="rounded-xl border bg-muted/50 p-6 text-center text-sm">
          {m.empty}
        </p>
      )}
    </div>
  )
}
