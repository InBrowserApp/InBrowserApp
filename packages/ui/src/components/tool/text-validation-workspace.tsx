import { useId, useRef, useState } from "react"

import { ToolOpenTextFile } from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent, CardHeader } from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  Check,
  FileCheck,
  FileText,
  LoaderCircle,
  Trash2,
  TriangleAlert,
} from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

type TextValidationIssue = {
  message: string
  path?: string
  detail?: string
  location: { offset: number; endOffset?: number; line: number; column: number }
  language?: "en"
  warning?: boolean
}

type TextValidationWorkspaceProps = {
  example: string
  fileAccept?: string
  editorClassName?: string
  severityLabels?: { error: string; warning: string }
  check: (source: string) => Promise<TextValidationIssue[]>
  messages: {
    inputLabel: string
    placeholder: string
    openFile: string
    example: string
    clear: string
    validate: string
    results: string
    idle: string
    valid: string
    invalid: string
    location: string
    fileError: string
    checkError: string
  }
}

function TextValidationWorkspace({
  example,
  fileAccept,
  editorClassName,
  severityLabels,
  check,
  messages,
}: TextValidationWorkspaceProps) {
  const id = useId()
  const editor = useRef<HTMLTextAreaElement>(null)
  const revision = useRef(0)
  const [source, setSource] = useState("")
  const [issues, setIssues] = useState<TextValidationIssue[]>()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const invalid = issues && issues.length > 0
  const warningsOnly = invalid && issues.every((issue) => issue.warning)
  const canValidate = !busy && Boolean(source.trim())
  const status =
    error ||
    (issues ? (invalid ? messages.invalid : messages.valid) : messages.idle)

  function replaceSource(value: string) {
    revision.current++
    setSource(value.replace(/\r\n?/g, "\n"))
    setIssues(undefined)
    setError("")
    setBusy(false)
  }

  async function validate() {
    const current = ++revision.current
    setBusy(true)
    setError("")
    try {
      const result = await check(source)
      if (revision.current === current) setIssues(result)
    } catch {
      if (revision.current === current) setError(messages.checkError)
    } finally {
      if (revision.current === current) setBusy(false)
    }
  }

  async function openFile(file: File) {
    const current = ++revision.current
    setBusy(false)
    setError("")
    try {
      const value = await file.text()
      if (revision.current === current) replaceSource(value)
    } catch {
      if (revision.current === current) setError(messages.fileError)
    }
  }

  function goToIssue({
    offset,
    endOffset,
    line,
  }: TextValidationIssue["location"]) {
    const input = editor.current!
    input.focus()
    const lineEnd = input.value.indexOf("\n", offset)
    input.setSelectionRange(
      offset,
      endOffset ?? (lineEnd < 0 ? input.value.length : lineEnd)
    )
    input.scrollTop =
      (line - 1) * parseFloat(getComputedStyle(input).lineHeight)
  }

  return (
    <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <Card className="min-w-0">
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
          <label htmlFor={id} className="font-medium">
            {messages.inputLabel}
          </label>
          <div className="flex flex-wrap gap-1">
            <ToolOpenTextFile
              accept={fileAccept ?? ""}
              label={messages.openFile}
              size="sm"
              onFile={(file) => void openFile(file)}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => replaceSource(example)}
            >
              <FileText aria-hidden="true" />
              {messages.example}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="grid gap-3">
          <Textarea
            id={id}
            ref={editor}
            dir="ltr"
            wrap="off"
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            className={cn(
              "[field-sizing:fixed] h-72 min-w-0 resize-y overflow-auto font-mono leading-6",
              editorClassName
            )}
            value={source}
            placeholder={messages.placeholder}
            onChange={(event) => replaceSource(event.currentTarget.value)}
            onKeyDown={(event) => {
              if (
                (event.ctrlKey || event.metaKey) &&
                event.key === "Enter" &&
                canValidate
              ) {
                void validate()
              }
            }}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              onClick={() => void validate()}
              disabled={!canValidate}
            >
              {busy ? (
                <LoaderCircle aria-hidden="true" className="animate-spin" />
              ) : (
                <FileCheck aria-hidden="true" />
              )}
              {messages.validate}
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                replaceSource("")
                editor.current?.focus()
              }}
              disabled={!source}
            >
              <Trash2 aria-hidden="true" />
              {messages.clear}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="min-w-0 self-start">
        <CardHeader>
          <h2 className="font-medium">{messages.results}</h2>
        </CardHeader>
        <CardContent className="grid gap-3">
          <p
            role="status"
            className="flex items-start gap-2 text-sm text-muted-foreground"
          >
            {invalid || error ? (
              <TriangleAlert
                aria-hidden="true"
                className={cn(
                  "mt-0.5 size-4 shrink-0",
                  warningsOnly && !error
                    ? "text-amber-600 dark:text-amber-400"
                    : "text-destructive"
                )}
              />
            ) : null}
            {issues && !invalid && !error ? (
              <Check
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
              />
            ) : null}
            {status}
          </p>
          {invalid && (
            <ol className="grid max-h-80 gap-2 overflow-y-auto">
              {issues.map(
                ({ path, message, detail, language, location, warning }) => (
                  <li key={JSON.stringify([location.offset, path, message])}>
                    <button
                      type="button"
                      className="grid w-full gap-1 rounded-md border bg-muted/30 p-3 text-start text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
                      onClick={() => goToIssue(location)}
                    >
                      <span className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs text-muted-foreground">
                        {severityLabels && (
                          <span
                            className={cn(
                              "font-medium",
                              warning
                                ? "text-amber-700 dark:text-amber-400"
                                : "text-destructive"
                            )}
                          >
                            {warning
                              ? severityLabels.warning
                              : severityLabels.error}
                          </span>
                        )}
                        {messages.location
                          .replace("{line}", String(location.line))
                          .replace("{column}", String(location.column))}
                      </span>
                      {path ? (
                        <code
                          dir="ltr"
                          className="w-fit max-w-full font-medium break-all"
                        >
                          {path}
                        </code>
                      ) : null}
                      {language === "en" ? (
                        <bdi
                          dir="ltr"
                          lang={language}
                          className="block min-w-0 text-left wrap-anywhere"
                        >
                          {message}
                        </bdi>
                      ) : (
                        <span className="min-w-0 wrap-anywhere">{message}</span>
                      )}
                      {detail && (
                        <bdi
                          dir="ltr"
                          lang="en"
                          className="block min-w-0 text-left text-xs wrap-anywhere text-muted-foreground"
                        >
                          {detail}
                        </bdi>
                      )}
                    </button>
                  </li>
                )
              )}
            </ol>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export { TextValidationWorkspace }
