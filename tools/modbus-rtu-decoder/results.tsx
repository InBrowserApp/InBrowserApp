import { useMemo, useState, type ReactNode } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Check, ChevronDown, TriangleAlert } from "@workspace/ui/icons"
import { hex, type Fields, type Frame, type LogLine } from "./core/frame"
import type { Messages } from "./types"

const pageSize = 20
const acknowledgement = 5
type Labels = { m: Messages; numbers: Intl.NumberFormat }

function otherProblem(line: LogLine) {
  return (
    "error" in line ||
    Boolean(line.issue) ||
    line.meaning.kind === "invalidPayload" ||
    (line.meaning.kind === "exception" && line.meaning.code !== acknowledgement)
  )
}

function summarize(lines: LogLine[]) {
  let frameCount = 0
  let crcErrors = 0
  let otherErrors = 0
  const problems: LogLine[] = []
  for (const line of lines) {
    const frame = !("error" in line)
    const badCrc = frame && line.recorded !== line.computed
    const other = otherProblem(line)
    if (frame) frameCount++
    if (badCrc) crcErrors++
    if (other) otherErrors++
    if (badCrc || other) problems.push(line)
  }
  return { frameCount, crcErrors, otherErrors, problems }
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-mono text-sm wrap-anywhere">{children}</dd>
    </div>
  )
}

function fieldValues(fields: Fields, m: Messages, numbers: Intl.NumberFormat) {
  return Object.entries(fields).map(([field, value]) => {
    const key = field as keyof Fields
    return (
      <Fact key={field} label={m[key]}>
        <bdi dir="ltr" data-series={Array.isArray(value) || undefined}>
          {Array.isArray(value)
            ? value.map(numbers.format).join(" · ")
            : numbers.format(value)}
        </bdi>
        {key === "bits" && fields.quantity === undefined && (
          <p className="mt-1 font-sans text-xs text-muted-foreground">
            {m.paddedBits}
          </p>
        )}
      </Fact>
    )
  })
}

function frameName(frame: Frame, m: Messages) {
  const baseCode = String(
    frame.functionCode & 0x7f
  ) as keyof Messages["functions"]
  const name = m.functions[baseCode] ?? m.unknown
  const { meaning } = frame
  if (meaning.kind === "data") {
    return {
      name,
      direction:
        meaning.variants.length > 1
          ? m.both
          : m[meaning.variants[0]!.direction],
    }
  }
  return {
    name,
    direction:
      meaning.kind === "exception"
        ? meaning.code === acknowledgement
          ? m.exceptions["5"]
          : m.exception
        : undefined,
  }
}

function FrameDetails({ frame, m, numbers }: Labels & { frame: Frame }) {
  const { meaning } = frame
  const valid = frame.recorded === frame.computed
  return (
    <>
      <dl className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-3 rounded-lg bg-muted/35 p-3 lg:grid-cols-4">
        <Fact label={m.device}>
          <bdi>{numbers.format(frame.unit)}</bdi>
        </Fact>
        <Fact label={m.function}>
          <bdi>{hex(frame.functionCode)}</bdi>
        </Fact>
        <Fact label={m.crcReceived}>
          <bdi>{hex(frame.recorded, 4)}</bdi>
        </Fact>
        {!valid && (
          <Fact label={m.crcExpected}>
            <bdi>{hex(frame.computed, 4)}</bdi>
          </Fact>
        )}
      </dl>

      {meaning.kind === "data" &&
        meaning.variants.map(({ direction, fields }) => (
          <div className="grid gap-2" key={direction}>
            {meaning.variants.length > 1 && (
              <h3 className="text-sm font-medium">{m[direction]}</h3>
            )}
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-3 [&>div:has([data-series])]:col-span-full">
              {fieldValues(fields, m, numbers)}
            </dl>
          </div>
        ))}
      {meaning.kind === "exception" && (
        <dl>
          <Fact label={m.exceptionCode}>
            <bdi>{hex(meaning.code)}</bdi>{" "}
            <span className="font-sans">
              {m.exceptions[
                String(meaning.code) as keyof Messages["exceptions"]
              ] ?? m.exception}
            </span>
          </Fact>
        </dl>
      )}
      {frame.issue && (
        <p className="text-sm text-destructive">{m[frame.issue]}</p>
      )}
      {meaning.kind === "invalidPayload" && (
        <p className="text-sm text-destructive">{m.invalidPayload}</p>
      )}
      {meaning.kind === "unknown" && frame.payload.length > 0 && (
        <dl>
          <Fact label={m.payload}>
            <bdi dir="ltr">
              {Array.from(frame.payload, (byte) => hex(byte).slice(2)).join(
                " "
              )}
            </bdi>
          </Fact>
        </dl>
      )}
    </>
  )
}

function ResultLine({
  line,
  m,
  numbers,
  expanded,
}: Labels & { line: LogLine; expanded: boolean }) {
  const invalid = "error" in line
  const info = invalid
    ? { name: m[line.error], direction: undefined }
    : frameName(line, m)
  const crcOk = !invalid && line.recorded === line.computed
  const CrcIcon = crcOk ? Check : TriangleAlert
  const warning = otherProblem(line)
  return (
    <details open={expanded} className="group min-w-0 rounded-lg border">
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-1 rounded-lg px-3 py-2.5 text-sm hover:bg-muted/50 focus-visible:outline-2 focus-visible:outline-ring">
        <span className="flex min-w-22 items-center gap-2 text-xs text-muted-foreground">
          <ChevronDown
            className="size-4 shrink-0 transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
          {m.line.replace("{number}", numbers.format(line.line))}
        </span>
        <span className="min-w-0 flex-1 basis-40 font-medium">{info.name}</span>
        {!invalid && (
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
            {line.marker && (
              <bdi className="rounded bg-muted px-1.5 py-0.5">
                {line.marker === "TX" || line.marker === "RX"
                  ? line.marker
                  : m[line.marker]}
              </bdi>
            )}
            {info.direction && (
              <span
                className={
                  warning ? "text-destructive" : "text-muted-foreground"
                }
              >
                {info.direction}
              </span>
            )}
            <bdi className="font-mono text-muted-foreground">
              {numbers.format(line.unit)} · {hex(line.functionCode)}
            </bdi>
            <span
              className={`flex items-center gap-1 ${crcOk ? "text-muted-foreground" : "text-destructive"}`}
            >
              <CrcIcon className="size-3.5" aria-hidden="true" />
              {crcOk ? m.crcValid : m.crcInvalid}
            </span>
          </span>
        )}
      </summary>
      <div className="grid min-w-0 gap-4 border-t px-3 py-3">
        {!invalid && <FrameDetails frame={line} m={m} numbers={numbers} />}
        <dl>
          <Fact label={m.frame}>
            <bdi dir="ltr">{line.raw}</bdi>
          </Fact>
        </dl>
      </div>
    </details>
  )
}

export function Results({
  lines,
  lang,
  m,
}: {
  lines: LogLine[]
  lang: string
  m: Messages
}) {
  const [problems, setProblems] = useState(false)
  const [limit, setLimit] = useState(pageSize)
  const numbers = new Intl.NumberFormat(lang, { useGrouping: false })
  const summary = useMemo(() => summarize(lines), [lines])
  const visible = problems ? summary.problems : lines
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <h2 className="font-heading text-lg font-semibold">{m.results}</h2>
        <dl className="grid grid-cols-3 gap-2 rounded-lg bg-muted/35 p-3">
          {(
            [
              [m.frames, summary.frameCount],
              [m.crcErrors, summary.crcErrors],
              [m.otherErrors, summary.otherErrors],
            ] as const
          ).map(([label, value]) => (
            <Fact key={label} label={label}>
              {numbers.format(value)}
            </Fact>
          ))}
        </dl>
        <div className="flex flex-wrap gap-2">
          {([false, true] as const).map((mode) => (
            <Button
              key={String(mode)}
              type="button"
              size="sm"
              variant={problems === mode ? "secondary" : "outline"}
              aria-pressed={problems === mode}
              onClick={() => {
                setProblems(mode)
                setLimit(pageSize)
              }}
            >
              {mode ? m.problems : m.all}
            </Button>
          ))}
        </div>
        {visible.length ? (
          <div className="grid gap-2">
            {visible.slice(0, limit).map((line, index) => (
              <ResultLine
                key={line.line}
                line={line}
                m={m}
                numbers={numbers}
                expanded={index === 0}
              />
            ))}
          </div>
        ) : (
          problems && (
            <p className="text-sm text-muted-foreground">{m.noProblems}</p>
          )
        )}
        {visible.length > limit && (
          <Button
            type="button"
            variant="outline"
            className="self-start"
            onClick={() => setLimit((current) => current + pageSize)}
          >
            {m.showMore}
          </Button>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
