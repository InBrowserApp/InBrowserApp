import { useEffect, useId, useRef, useState, type FormEvent } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@workspace/ui/components/ui/field"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  Check,
  File,
  FileCheck,
  LoaderCircle,
  Upload,
  X,
} from "@workspace/ui/icons"
import { fileSizeFormatter } from "@workspace/ui/lib/format-file-size"
import { cn } from "@workspace/ui/lib/utils"

import {
  hashFile,
  parseChecksum,
  type Checksum,
  type ParseError,
} from "./core/checksum"

export type ChecksumMessages = typeof import("./messages/en.json")

type Props = Readonly<{ lang: string; messages: ChecksumMessages }>
type State =
  | { kind: "idle" }
  | { kind: "working"; progress: number }
  | { kind: "error"; message: ParseError | "readError" }
  | { kind: "result"; checksum: Checksum; matches: boolean }

export default function ChecksumVerifier({ lang, messages }: Props) {
  const expectedId = useId()
  const helpId = useId()
  const errorId = useId()
  const fileInput = useRef<HTMLInputElement>(null)
  const expectedInput = useRef<HTMLTextAreaElement>(null)
  const active = useRef<AbortController>(null)
  const cached = useRef<Checksum>(null)
  const [file, setFile] = useState<File | null>(null)
  const [expected, setExpected] = useState("")
  const [state, setState] = useState<State>({ kind: "idle" })
  const [dragging, setDragging] = useState(false)
  const working = state.kind === "working"
  const invalidExpected =
    state.kind === "error" && state.message !== "readError"

  useEffect(() => () => active.current?.abort(), [])

  function selectFile(next: File) {
    cached.current = null
    setFile(next)
    setState({ kind: "idle" })
  }

  function cancel() {
    active.current?.abort()
    active.current = null
    setState({ kind: "idle" })
  }

  async function verify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!file || active.current) return

    const reference = parseChecksum(expected, file.name)
    if (typeof reference === "string") {
      setState({ kind: "error", message: reference })
      expectedInput.current?.focus()
      return
    }

    const run = new AbortController()
    active.current = run
    setState({ kind: "working", progress: 0 })
    try {
      const hex =
        cached.current?.algorithm === reference.algorithm
          ? cached.current.hex
          : await hashFile(
              file,
              reference.algorithm,
              run.signal,
              (progress) => {
                setState({ kind: "working", progress })
              }
            )
      const checksum = { algorithm: reference.algorithm, hex }
      cached.current = checksum
      setState({ kind: "result", checksum, matches: hex === reference.hex })
    } catch {
      if (!run.signal.aborted) setState({ kind: "error", message: "readError" })
    } finally {
      if (active.current === run) active.current = null
    }
  }

  return (
    <Card>
      <CardContent className="grid gap-5">
        <form onSubmit={(event) => void verify(event)} className="grid gap-5">
          <div
            className={cn(
              "grid min-w-0 gap-3 rounded-lg border border-dashed border-border bg-muted/25 p-4 sm:p-5",
              dragging && "border-primary bg-accent"
            )}
            onDragOver={(event) => {
              if (!event.dataTransfer.types.includes("Files")) return
              event.preventDefault()
              event.dataTransfer.dropEffect = working ? "none" : "copy"
              setDragging(!working)
            }}
            onDragLeave={(event) => {
              if (
                !(event.relatedTarget instanceof Node) ||
                !event.currentTarget.contains(event.relatedTarget)
              )
                setDragging(false)
            }}
            onDrop={(event) => {
              event.preventDefault()
              setDragging(false)
              const dropped = event.dataTransfer.files[0]
              if (!working && dropped) selectFile(dropped)
            }}
          >
            <input
              type="file"
              ref={fileInput}
              hidden
              disabled={working}
              onChange={(event) => {
                const selected = event.currentTarget.files?.[0]
                if (selected) selectFile(selected)
                event.currentTarget.value = ""
              }}
            />
            {file && (
              <div className="flex items-center gap-3">
                <File
                  className="size-5 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-sm font-medium wrap-anywhere">
                    <bdi>{file.name}</bdi>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <bdi>{fileSizeFormatter(lang)(file.size)}</bdi>
                  </p>
                </div>
              </div>
            )}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <Button
                type="button"
                variant="outline"
                disabled={working}
                onClick={() => fileInput.current?.click()}
              >
                <Upload data-icon="inline-start" />
                {file ? messages.replaceFile : messages.chooseFile}
              </Button>
              {!file && (
                <span className="text-sm text-muted-foreground">
                  {messages.dropFile}
                </span>
              )}
            </div>
          </div>

          <Field data-invalid={invalidExpected || undefined}>
            <FieldLabel htmlFor={expectedId}>{messages.expected}</FieldLabel>
            <Textarea
              ref={expectedInput}
              id={expectedId}
              dir="ltr"
              aria-describedby={
                invalidExpected ? `${helpId} ${errorId}` : helpId
              }
              aria-invalid={invalidExpected || undefined}
              className="max-h-56 min-h-24 resize-y overflow-y-auto font-mono text-sm wrap-anywhere"
              autoCapitalize="off"
              spellCheck={false}
              readOnly={working}
              value={expected}
              onChange={(event) => {
                setExpected(event.currentTarget.value)
                setState({ kind: "idle" })
              }}
            />
            <FieldDescription id={helpId}>
              {messages.expectedHelp}
            </FieldDescription>
            {invalidExpected && (
              <FieldError id={errorId}>{messages[state.message]}</FieldError>
            )}
          </Field>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="submit"
              disabled={!file || !expected.trim()}
              aria-disabled={working || undefined}
              className="aria-disabled:opacity-50"
            >
              {working ? (
                <LoaderCircle
                  data-icon="inline-start"
                  className="motion-safe:animate-spin"
                />
              ) : (
                <FileCheck data-icon="inline-start" />
              )}
              {working ? messages.verifying : messages.verify}
            </Button>
            {working && (
              <Button type="button" variant="outline" onClick={cancel}>
                {messages.cancel}
              </Button>
            )}
          </div>

          {state.kind === "working" && (
            <progress
              aria-label={messages.verifying}
              className="h-1.5 w-full overflow-hidden rounded-full bg-muted text-primary [&::-moz-progress-bar]:bg-primary [&::-webkit-progress-bar]:bg-muted [&::-webkit-progress-value]:bg-primary"
              max={100}
              value={state.progress}
            />
          )}
          {state.kind === "error" && state.message === "readError" && (
            <p role="alert" className="text-sm text-destructive">
              {messages.readError}
            </p>
          )}
        </form>

        <div
          className={
            state.kind === "result"
              ? "grid gap-3 rounded-lg border bg-muted/25 p-4 sm:p-5"
              : "contents"
          }
        >
          <div
            role="status"
            className={state.kind === "result" ? "grid gap-1" : "sr-only"}
          >
            {working && messages.verifying}
            {state.kind === "result" && (
              <>
                <p
                  className={cn(
                    "flex items-center gap-2 text-sm font-semibold",
                    state.matches
                      ? "text-green-700 dark:text-green-400"
                      : "text-destructive"
                  )}
                >
                  {state.matches ? (
                    <Check className="size-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <X className="size-4 shrink-0" aria-hidden="true" />
                  )}
                  {state.matches ? messages.match : messages.mismatch}
                </p>
                {!state.matches && (
                  <p className="text-sm text-muted-foreground">
                    {messages.mismatchHelp}
                  </p>
                )}
              </>
            )}
          </div>
          {state.kind === "result" && (
            <div className="grid gap-2">
              <p className="text-sm font-medium">
                {messages.computed} <bdi>({state.checksum.algorithm})</bdi>
              </p>
              <code
                dir="ltr"
                className="rounded-md border bg-background p-2 text-sm wrap-anywhere select-all"
              >
                {state.checksum.hex}
              </code>
              <ToolCopyButton
                className="justify-self-start"
                value={state.checksum.hex}
                copyLabel={messages.copy}
                copiedLabel={messages.copied}
                failedLabel={messages.copyFailed}
              />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
