import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent, CardHeader } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/ui/table"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { CalendarDays } from "@workspace/ui/icons"
import { hasEmbeddedStart, previewRule } from "./preview"
import type English from "./messages/en.json"

type Messages = Omit<typeof English, "guide">

const initial = { rule: "", start: "", zone: "UTC" }
const examples = {
  monthExample: {
    rule: "FREQ=MONTHLY;COUNT=6",
    start: "2026-01-31T09:00",
    zone: "UTC",
  },
  dstExample: {
    rule: "DTSTART;TZID=America/New_York:20260307T023000\nRRULE:FREQ=DAILY;COUNT=4",
    start: "",
    zone: "America/New_York",
  },
} as const

export default function Client({
  messages: m,
  lang,
  zones,
}: {
  messages: Messages
  lang: string
  zones: string[]
}) {
  const id = useId()
  const [input, setInput] = useState(initial)
  const [result, setResult] = useState<ReturnType<typeof previewRule>>()
  const error = result && "error" in result ? m[result.error] : undefined
  const preview = result && "rows" in result ? result : undefined

  function update(change: Partial<typeof initial>) {
    setInput((current) => ({ ...current, ...change }))
    setResult(undefined)
  }

  function loadExample(key: keyof typeof examples) {
    const example = examples[key]
    setInput(example)
    setResult(previewRule(example, lang))
  }

  return (
    <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)]">
      <Card>
        <CardContent>
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              if (input.rule.trim()) setResult(previewRule(input, lang))
            }}
          >
            <div className="grid gap-2">
              <Label htmlFor={`${id}-rule`}>{m.rule}</Label>
              <p id={`${id}-help`} className="text-sm text-muted-foreground">
                {m.ruleHelp}
              </p>
              <Textarea
                id={`${id}-rule`}
                dir="ltr"
                rows={4}
                spellCheck={false}
                autoComplete="off"
                className="field-sizing-fixed min-h-24 font-mono"
                aria-describedby={`${id}-help`}
                value={input.rule}
                onChange={(event) =>
                  update({ rule: event.currentTarget.value })
                }
              />
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => loadExample("monthExample")}
                >
                  {m.monthExample}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => loadExample("dstExample")}
                >
                  {m.dstExample}
                </Button>
              </div>
            </div>
            {!hasEmbeddedStart(input.rule) ? (
              <div className="grid gap-2">
                <Label htmlFor={`${id}-start`}>{m.start}</Label>
                <Input
                  id={`${id}-start`}
                  type="datetime-local"
                  value={input.start}
                  onChange={(event) =>
                    update({ start: event.currentTarget.value })
                  }
                />
              </div>
            ) : null}
            <div className="grid gap-2">
              <Label htmlFor={`${id}-zone`}>{m.zone}</Label>
              <Input
                id={`${id}-zone`}
                dir="ltr"
                list={`${id}-zone-options`}
                autoComplete="off"
                spellCheck={false}
                aria-describedby={`${id}-zone-help`}
                value={input.zone}
                onChange={(event) =>
                  update({ zone: event.currentTarget.value })
                }
              />
              <datalist id={`${id}-zone-options`}>
                {zones.map((zone) => (
                  <option key={zone} value={zone} />
                ))}
              </datalist>
              <p
                id={`${id}-zone-help`}
                className="text-sm text-muted-foreground"
              >
                {m.zoneHelp}
              </p>
            </div>
            {error ? (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            ) : null}
            <div className="flex flex-wrap gap-2">
              <Button type="submit" disabled={!input.rule.trim()}>
                <CalendarDays aria-hidden="true" /> {m.show}
              </Button>
              <Button
                type="button"
                variant="ghost"
                disabled={
                  !input.rule && !input.start && input.zone === initial.zone
                }
                onClick={() => update(initial)}
              >
                {m.clear}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="min-w-0 gap-3">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-semibold">{m.results}</h2>
            {preview?.rows.length ? (
              <ToolCopyButton
                value={preview.rows.map((row) => row.value).join("\n")}
                copyLabel={m.copy}
                copiedLabel={m.copied}
              />
            ) : null}
          </div>
        </CardHeader>
        <CardContent className="grid gap-3">
          {preview?.rows.length ? (
            <>
              {!preview.allDay ? (
                <p className="flex flex-wrap items-baseline gap-x-2 text-sm text-muted-foreground">
                  <span>{m.ruleZone}</span>
                  <bdi className="font-mono">{preview.ruleZone}</bdi>
                </p>
              ) : null}
              <div className="rounded-lg border">
                <Table className="whitespace-normal">
                  <TableHeader>
                    <TableRow className="bg-muted/40">
                      <TableHead className="text-start whitespace-normal">
                        {m.row}
                      </TableHead>
                      {!preview.allDay ? (
                        <TableHead className="w-24 text-start whitespace-normal">
                          {m.offset}
                        </TableHead>
                      ) : null}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {preview.rows.map((row) => (
                      <TableRow key={row.value}>
                        <TableCell className="whitespace-normal">
                          <time dateTime={row.value}>{row.label}</time>
                        </TableCell>
                        {row.offset ? (
                          <TableCell className="font-mono">
                            <bdi dir="ltr">{row.offset}</bdi>
                          </TableCell>
                        ) : null}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </>
          ) : (
            <p role="status" className="text-sm text-muted-foreground">
              {preview ? m.none : m.empty}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
