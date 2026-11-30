import { useId, useMemo, useRef, useState } from "react"
import { extractGitHubHeadings } from "@workspace/markdown/github-headings"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { FileText } from "@workspace/ui/icons"
import { formatToc } from "./core/toc"
import type { Messages } from "./types"

const example = [
  "# Project",
  "",
  "## Getting started",
  "",
  "### Install",
  "",
  "### Configure",
  "",
  "## FAQ",
].join("\n")

export default function MarkdownTocGenerator({
  messages,
}: Readonly<{ messages: Messages }>) {
  const id = useId()
  const importer = useTextFileImport()
  const sourceField = useRef<HTMLTextAreaElement>(null)
  const [source, setSource] = useState("")
  const [readError, setReadError] = useState(false)
  const [includeTitle, setIncludeTitle] = useState(false)
  const [deepestHeading, setDeepestHeading] = useState(6)
  const headings = useMemo(() => extractGitHubHeadings(source), [source])
  const output = formatToc(headings, includeTitle ? 1 : 2, deepestHeading)

  function updateSource(value: string) {
    importer.cancel()
    setReadError(false)
    setSource(value)
  }

  function openFile(file: File) {
    setReadError(false)
    void importer.read(file, setSource, () => setReadError(true))
  }

  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader className="items-center">
          <CardTitle>
            <label htmlFor={`${id}-source`}>{messages.input}</label>
          </CardTitle>
          <CardAction>
            {!source && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  updateSource(example)
                  sourceField.current?.focus()
                }}
              >
                <FileText data-icon="inline-start" aria-hidden="true" />
                {messages.example}
              </Button>
            )}
            <ToolOpenTextFile
              size="sm"
              accept=".md,.markdown,.mdown,.txt,text/markdown,text/plain"
              label={messages.openFile}
              onFile={openFile}
            />
          </CardAction>
        </CardHeader>
        <CardContent className="grid gap-2">
          <Textarea
            id={`${id}-source`}
            ref={sourceField}
            dir="ltr"
            rows={6}
            spellCheck={false}
            className="max-h-96 min-h-36 resize-y font-mono"
            placeholder={messages.inputPlaceholder}
            value={source}
            onChange={(event) => updateSource(event.target.value)}
          />
          {readError && (
            <p role="alert" className="text-sm text-destructive">
              {messages.readError}
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="items-center">
          <CardTitle>
            <label htmlFor={`${id}-output`}>{messages.output}</label>
          </CardTitle>
          <CardAction>
            <ToolCopyButton
              value={output}
              variant="default"
              copyLabel={messages.copy}
              copiedLabel={messages.copied}
              failedLabel={messages.copyFailed}
            />
          </CardAction>
        </CardHeader>
        <CardContent className="grid gap-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <label className="flex items-center gap-2">
              <Checkbox
                checked={includeTitle}
                onCheckedChange={(checked) => setIncludeTitle(checked === true)}
              />
              {messages.includeTitle}
            </label>
            <label className="flex items-center gap-2">
              {messages.deepestHeading}
              <select
                value={deepestHeading}
                className="h-8 rounded-lg border border-input bg-background px-2"
                onChange={(event) =>
                  setDeepestHeading(Number(event.target.value))
                }
              >
                {[2, 3, 4, 5, 6].map((level) => (
                  <option key={level} value={level}>
                    H{level}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <Textarea
            id={`${id}-output`}
            dir="ltr"
            readOnly
            rows={4}
            wrap="off"
            spellCheck={false}
            className="max-h-96 min-h-24 resize-y font-mono"
            placeholder={
              source.trim() ? messages.noHeadings : messages.outputPlaceholder
            }
            value={output}
          />
        </CardContent>
      </Card>
    </div>
  )
}
