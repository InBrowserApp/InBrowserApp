import { useEffect, useRef, useState } from "react"

import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/ui/table"
import { ArrowLeftRight, Check, LoaderCircle } from "@workspace/ui/icons"
import { fileSizeFormatter } from "@workspace/ui/lib/format-file-size"

import { compareFiles, type Comparison } from "./core/compare"

export type BinaryMessages = typeof import("./messages/en.json")

type Props = Readonly<{ lang: string; messages: BinaryMessages }>
type State =
  | { kind: "idle" }
  | { kind: "working"; progress: number }
  | { kind: "ready"; result: Comparison }
  | { kind: "error" }

function hexByte(byte: number) {
  return byte.toString(16).toUpperCase().padStart(2, "0")
}

function hexOffset(offset: number) {
  return `0x${offset.toString(16).toUpperCase().padStart(8, "0")}`
}

function Results({
  result,
  first,
  second,
  lang,
  messages,
}: Props & { result: Comparison; first: File; second: File }) {
  const number = new Intl.NumberFormat(lang).format
  const size = fileSizeFormatter(lang)
  const firstDifference = result.differences[0]
  const tableLabel =
    result.differences.length < result.count
      ? messages.firstDifferences.replace(
          "{count}",
          number(result.differences.length)
        )
      : messages.differences
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {firstDifference ? (
            <ArrowLeftRight aria-hidden="true" className="size-4" />
          ) : (
            <Check
              aria-hidden="true"
              className="size-4 text-green-700 dark:text-green-400"
            />
          )}
          {firstDifference ? messages.different : messages.identical}
        </CardTitle>
      </CardHeader>
      <CardContent className="grid min-w-0 gap-4">
        <dl className="grid grid-cols-2 gap-4 rounded-lg border bg-muted/25 p-4 sm:grid-cols-4">
          <div className="grid gap-1">
            <dt className="text-sm text-muted-foreground">
              {messages.firstFile}
            </dt>
            <dd className="font-semibold">
              <bdi>{size(first.size)}</bdi>
            </dd>
          </div>
          <div className="grid gap-1">
            <dt className="text-sm text-muted-foreground">
              {messages.secondFile}
            </dt>
            <dd className="font-semibold">
              <bdi>{size(second.size)}</bdi>
            </dd>
          </div>
          <div className="grid gap-1">
            <dt className="text-sm text-muted-foreground">
              {messages.differingBytes}
            </dt>
            <dd className="font-semibold">
              <bdi>{number(result.count)}</bdi>
            </dd>
          </div>
          {firstDifference && (
            <div className="grid gap-1">
              <dt className="text-sm text-muted-foreground">
                {messages.firstOffset}
              </dt>
              <dd className="font-mono font-semibold">
                <bdi>{hexOffset(firstDifference.offset)}</bdi>
              </dd>
            </div>
          )}
        </dl>
        {firstDifference && (
          <>
            <p className="text-sm font-medium">{tableLabel}</p>
            <div
              role="region"
              aria-label={tableLabel}
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling through the differences.
              tabIndex={0}
              className="max-h-80 overflow-auto rounded-lg border focus-visible:ring-2 focus-visible:ring-ring"
            >
              <table className="w-full text-sm">
                <TableHeader className="sticky top-0 bg-background">
                  <TableRow>
                    <TableHead scope="col" className="text-start">
                      {messages.offset}
                    </TableHead>
                    <TableHead
                      scope="col"
                      className="text-start whitespace-normal"
                    >
                      {messages.firstFile}
                    </TableHead>
                    <TableHead
                      scope="col"
                      className="text-start whitespace-normal"
                    >
                      {messages.secondFile}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.differences.map(({ offset, first: a, second: b }) => (
                    <TableRow key={offset}>
                      <TableCell>
                        <bdi className="font-mono">{hexOffset(offset)}</bdi>
                      </TableCell>
                      {[a, b].map((byte, index) => (
                        <TableCell key={index} className="whitespace-normal">
                          {byte === null ? (
                            <span className="text-muted-foreground">
                              {messages.pastEnd}
                            </span>
                          ) : (
                            <bdi className="font-mono">{hexByte(byte)}</bdi>
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </table>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}

export default function BinaryFileComparison({ lang, messages }: Props) {
  const [first, setFirst] = useState<File | null>(null)
  const [second, setSecond] = useState<File | null>(null)
  const [state, setState] = useState<State>({ kind: "idle" })
  const active = useRef<AbortController>(null)
  const compareButton = useRef<HTMLButtonElement>(null)
  const working = state.kind === "working"
  const haveFiles = first !== null && second !== null

  useEffect(() => () => active.current?.abort(), [])

  function reset() {
    active.current?.abort()
    active.current = null
    setState({ kind: "idle" })
  }

  async function compare() {
    if (!haveFiles || active.current) return
    const request = new AbortController()
    active.current = request
    setState({ kind: "working", progress: 0 })
    try {
      const result = await compareFiles(
        first,
        second,
        request.signal,
        (progress) => {
          if (active.current === request)
            setState({ kind: "working", progress })
        }
      )
      if (active.current === request) setState({ kind: "ready", result })
    } catch {
      if (!request.signal.aborted) setState({ kind: "error" })
    } finally {
      if (active.current === request) active.current = null
    }
  }

  return (
    <div className="grid min-w-0 gap-4">
      <div className="grid min-w-0 gap-4 sm:grid-cols-2">
        <FileDropPicker
          name={first?.name ?? ""}
          accept=""
          formats={messages.anyType}
          labels={{
            chooseFile: messages.chooseFirst,
            changeFile: messages.replaceFirst,
            dropHint: messages.dropHint,
          }}
          onFile={(file) => {
            reset()
            setFirst(file)
          }}
        />
        <FileDropPicker
          name={second?.name ?? ""}
          accept=""
          formats={messages.anyType}
          labels={{
            chooseFile: messages.chooseSecond,
            changeFile: messages.replaceSecond,
            dropHint: messages.dropHint,
          }}
          onFile={(file) => {
            reset()
            setSecond(file)
          }}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          ref={compareButton}
          type="button"
          className="min-h-11 aria-disabled:opacity-50 sm:min-h-0"
          disabled={!haveFiles}
          aria-disabled={working || undefined}
          onClick={() => void compare()}
        >
          {working ? (
            <LoaderCircle
              className="motion-safe:animate-spin"
              data-icon="inline-start"
            />
          ) : (
            <ArrowLeftRight data-icon="inline-start" />
          )}
          {working ? messages.comparing : messages.compare}
        </Button>
        {working && (
          <Button
            type="button"
            variant="outline"
            className="min-h-11 sm:min-h-0"
            onClick={() => {
              reset()
              compareButton.current?.focus()
            }}
          >
            {messages.cancel}
          </Button>
        )}
      </div>
      <span role="status" className="sr-only">
        {working && messages.comparing}
        {state.kind === "ready" &&
          (state.result.count ? messages.different : messages.identical)}
      </span>
      {working && (
        <progress
          max={100}
          value={state.progress}
          aria-label={messages.comparing}
          className="h-1.5 w-full overflow-hidden rounded-full bg-muted text-primary [&::-moz-progress-bar]:bg-primary [&::-webkit-progress-bar]:bg-muted [&::-webkit-progress-value]:bg-primary"
        />
      )}
      {state.kind === "error" && (
        <p role="alert" className="text-sm text-destructive">
          {messages.error}
        </p>
      )}
      {state.kind === "ready" && haveFiles && (
        <Results
          result={state.result}
          first={first}
          second={second}
          lang={lang}
          messages={messages}
        />
      )}
    </div>
  )
}
