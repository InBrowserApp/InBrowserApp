import { useEffect, useRef, useState } from "react"
import { TableData } from "./table-data"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Layers } from "@workspace/ui/icons"
import { readRange, type Source } from "./pages"
import type { Messages } from "./types"

type RangeState =
  | { kind: "reading"; page: number }
  | Awaited<ReturnType<typeof readRange>>

const action = "h-auto min-h-10 whitespace-normal"
type OutputProps = Source & { fileName: string; messages: Messages }
export function TableOutput(props: OutputProps) {
  const { page, rows, messages, fileName, pdf, area, columns } = props
  const [last, setLast] = useState<string | null>(null)
  const [skip, setSkip] = useState(true)
  const layout = [area.x, area.y, area.width, area.height, ...columns].join("/")
  if (last === null)
    return (
      <>
        {page < pdf.numPages && (
          <Button
            className={action + " self-start"}
            variant="outline"
            onClick={() => setLast(String(pdf.numPages))}
          >
            <Layers aria-hidden="true" />
            {messages.combine}
          </Button>
        )}
        <TableData
          key={layout}
          parts={[{ page, rows, repeated: false }]}
          messages={messages}
          fileName={fileName}
        />
      </>
    )
  return (
    <RangePreview
      key={layout}
      {...props}
      last={last}
      setLast={setLast}
      skip={skip}
      setSkip={setSkip}
    />
  )
}

function RangePreview(
  props: OutputProps & {
    last: string
    setLast: (last: string | null) => void
    skip: boolean
    setSkip: (skip: boolean) => void
  }
) {
  const { last, setLast, skip, setSkip } = props
  const { page, pdf, messages: m, fileName } = props
  const [range, setRange] = useState<RangeState | null>(null)
  const active = useRef<AbortController>(null)
  useEffect(() => () => active.current?.abort(), [])
  const reading = range?.kind === "reading"
  async function combine() {
    const controller = new AbortController()
    active.current = controller
    const result = await readRange(
      props,
      Number(last),
      controller.signal,
      (next) => setRange({ kind: "reading", page: next })
    )
    if (!controller.signal.aborted) setRange(result)
  }

  const parts = range?.kind === "combined" ? range.parts : []
  const repeated = parts.filter((part) => part.repeated).length
  const pages = parts.map((part) =>
    skip && part.repeated ? { ...part, rows: part.rows.slice(1) } : part
  )
  return (
    <>
      <div className="grid min-w-0 gap-3 rounded-lg border bg-muted/20 p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 text-sm font-medium">
            <Layers aria-hidden="true" className="size-4 shrink-0" />
            {m.combine}
          </h3>
          <Button
            className={action}
            variant="ghost"
            size="sm"
            onClick={() => {
              active.current?.abort()
              setLast(null)
            }}
          >
            {m.singlePage.replace("{page}", String(page))}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          {m.rangeHint.replace("{page}", String(page))}
        </p>
        <form
          className="flex flex-wrap items-end gap-2"
          onSubmit={(event) => {
            event.preventDefault()
            if (range?.kind !== "combined") void combine()
          }}
        >
          <label className="grid min-w-0 gap-1 text-sm font-medium">
            {m.lastPage}
            <Input
              type="number"
              className="h-10 w-24"
              required
              min={page + 1}
              max={pdf.numPages}
              value={last}
              disabled={reading}
              onChange={(event) => {
                setLast(event.currentTarget.value)
                setRange(null)
              }}
            />
          </label>
          {reading ? (
            <Button
              key="cancel"
              type="button"
              variant="outline"
              className={action}
              onClick={() => {
                active.current?.abort()
                setRange(null)
              }}
            >
              {m.cancel}
            </Button>
          ) : (
            range?.kind !== "combined" && (
              <Button className={action} type="submit">
                {m.previewRange}
              </Button>
            )
          )}
        </form>
        {reading && (
          <p role="status" className="text-sm">
            {m.readingRange
              .replace("{page}", String(range.page))
              .replace("{last}", last)}
          </p>
        )}
        {(range?.kind === "failedPage" || range?.kind === "emptyPage") && (
          <p role="alert" className="text-sm text-destructive">
            {m[range?.kind].replace("{page}", String(range.page))}
          </p>
        )}
      </div>
      {repeated > 0 && (
        <div className="grid gap-1 text-sm">
          <label className="inline-flex min-h-9 items-center gap-2 font-medium">
            <input
              type="checkbox"
              checked={skip}
              onChange={(e) => setSkip(e.currentTarget.checked)}
            />
            {m.removeHeaders.replace("{count}", String(repeated))}
          </label>
          <p className="text-muted-foreground">{m.headerHint}</p>
        </div>
      )}

      {range?.kind === "combined" && (
        <TableData
          key={String(skip)}
          parts={pages}
          messages={m}
          fileName={fileName}
        />
      )}
    </>
  )
}
