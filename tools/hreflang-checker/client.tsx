import { useId, useState } from "react"

import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import {
  ToolPanelCard,
  ToolPanelCardContent,
  ToolPanelCardFooter,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { FileText, Languages, Search } from "@workspace/ui/icons"

import { ResultPanel } from "./components/result-panel"
import { checkMarkup } from "./core/check"
import { absoluteUrl } from "./core/source"
import { samples } from "./samples"

import type { Analysis, InputFormat } from "./core/check"
import type { Messages } from "./messages"

const empty = { status: "empty" } as const

export default function HreflangChecker({ messages }: { messages: Messages }) {
  const importer = useTextFileImport()
  const [format, setFormat] = useState<InputFormat>("html")
  const [source, setSource] = useState("")
  const [pageUrl, setPageUrl] = useState("")
  const [fileName, setFileName] = useState("")
  const [fileError, setFileError] = useState(false)
  const [analysis, setAnalysis] = useState<Analysis>(empty)
  const pageHint = useId()

  function replaceSource(text: string, name = "") {
    setSource(text)
    setPageUrl("")
    setFileName(name)
    setFileError(false)
    setAnalysis(empty)
  }

  return (
    <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <ToolPanelCard className="min-w-0">
        <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
          <div className="min-w-0">
            <h2 className="flex items-center gap-2 text-base font-medium">
              <Languages
                aria-hidden="true"
                className="size-4 text-muted-foreground"
              />
              {messages.input}
            </h2>
            {fileName && (
              <p className="mt-1 text-xs [overflow-wrap:anywhere] text-muted-foreground">
                <bdi>{fileName}</bdi>
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-1">
            <ToolOpenTextFile
              accept=".html,.htm,.xhtml,.xml,.txt"
              label={messages.openFile}
              size="sm"
              onFile={(file) => {
                setFileError(false)
                void importer.read(
                  file,
                  (text) => {
                    if (file.name.toLowerCase().endsWith(".xml"))
                      setFormat("sitemap")
                    else if (/\.x?html?$/i.test(file.name)) setFormat("html")
                    replaceSource(text, file.name)
                  },
                  () => setFileError(true)
                )
              }}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                importer.cancel()
                replaceSource(samples[format])
              }}
            >
              <FileText aria-hidden="true" data-icon="inline-start" />
              {messages.useSample}
            </Button>
          </div>
        </CardHeader>
        <ToolPanelCardContent className="gap-4">
          <label className="grid gap-1.5 text-sm font-medium">
            {messages.format}
            <select
              className="h-8 w-full min-w-0 rounded-lg border border-input bg-background px-2 font-normal focus-visible:outline-2 focus-visible:outline-ring"
              value={format}
              onChange={(event) => {
                setFormat(event.currentTarget.value as InputFormat)
                setAnalysis(empty)
              }}
            >
              <option value="html">{messages.html}</option>
              <option value="sitemap">{messages.sitemap}</option>
            </select>
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            {messages.source}
            <Textarea
              dir="ltr"
              rows={12}
              value={source}
              placeholder={
                format === "html"
                  ? messages.htmlPlaceholder
                  : messages.sitemapPlaceholder
              }
              spellCheck={false}
              autoCapitalize="none"
              onChange={(event) => {
                importer.cancel()
                setFileError(false)
                setSource(event.currentTarget.value)
                setAnalysis(empty)
              }}
              className="field-sizing-fixed max-h-128 min-h-52 resize-y font-mono text-sm leading-relaxed"
            />
          </label>
          {format === "html" && (
            <div className="grid gap-1.5">
              <label className="grid gap-1.5 text-sm font-medium">
                {messages.pageUrl}
                <Input
                  dir="ltr"
                  type="url"
                  aria-describedby={pageHint}
                  aria-invalid={pageUrl.trim() !== "" && !absoluteUrl(pageUrl)}
                  value={pageUrl}
                  onChange={(event) => {
                    setPageUrl(event.currentTarget.value)
                    setAnalysis(empty)
                  }}
                />
              </label>
              <p id={pageHint} className="text-sm text-muted-foreground">
                {messages.pageHint}
              </p>
            </div>
          )}
          {fileError && (
            <p role="alert" className="text-sm text-destructive">
              {messages.readError}
            </p>
          )}
        </ToolPanelCardContent>
        <ToolPanelCardFooter className="border-t py-3">
          <Button
            type="button"
            size="sm"
            disabled={!source.trim()}
            onClick={() => setAnalysis(checkMarkup(source, format, pageUrl))}
          >
            <Search aria-hidden="true" data-icon="inline-start" />
            {messages.check}
          </Button>
        </ToolPanelCardFooter>
      </ToolPanelCard>

      <ResultPanel analysis={analysis} messages={messages} />
    </div>
  )
}
