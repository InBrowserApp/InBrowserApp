import { useEffect, useRef, useState } from "react"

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
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { FileDiff, FileText } from "@workspace/ui/icons"

import { PatchResults } from "./components/patch-results"
import { readGitPatch } from "./core/patch"
import { sample } from "./sample"

import type { PatchAnalysis } from "./core/patch"
import type { Messages } from "./messages"

export default function GitPatchViewer({
  messages,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const importer = useTextFileImport()
  const [source, setSource] = useState("")
  const [fileName, setFileName] = useState("")
  const [fileError, setFileError] = useState(false)
  const [result, setResult] = useState<{
    analysis: PatchAnalysis
    revision: number
  } | null>(null)
  const analysis = result?.analysis
  const resultHeading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (analysis) resultHeading.current?.focus()
  }, [analysis])

  function loadPatch(text: string, name = "") {
    importer.cancel()
    const analysis = readGitPatch(text)
    setSource(text)
    setFileName(name)
    setFileError(false)
    setResult((previous) => ({
      analysis,
      revision: (previous?.revision ?? 0) + 1,
    }))
  }

  return (
    <div className="grid min-w-0 gap-4">
      <ToolPanelCard className="min-w-0">
        <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
          <h2 className="flex items-center gap-2 text-base font-medium">
            <FileText
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
            {messages.source}
          </h2>
          <div className="flex flex-wrap items-center gap-1">
            <ToolOpenTextFile
              accept=".patch,.diff,.txt,text/plain"
              label={messages.openFile}
              size="sm"
              onFile={(file) => {
                setFileError(false)
                void importer.read(
                  file,
                  (text) => loadPatch(text, file.name),
                  () => setFileError(true)
                )
              }}
            />
            <Button
              size="sm"
              variant="ghost"
              type="button"
              onClick={() => loadPatch(sample)}
            >
              <FileText aria-hidden="true" data-icon="inline-start" />
              {messages.useSample}
            </Button>
          </div>
        </CardHeader>
        <ToolPanelCardContent>
          {fileName && (
            <p className="text-xs [overflow-wrap:anywhere] text-muted-foreground">
              <bdi>{fileName}</bdi>
            </p>
          )}
          <Textarea
            aria-label={messages.source}
            dir="ltr"
            rows={7}
            spellCheck={false}
            autoCapitalize="none"
            placeholder={messages.placeholder}
            value={source}
            onChange={(event) => {
              importer.cancel()
              setSource(event.currentTarget.value)
              setFileName("")
              setFileError(false)
              setResult(null)
            }}
            className="field-sizing-fixed max-h-128 min-h-40 resize-y font-mono text-sm leading-relaxed"
          />
          {fileError && (
            <p role="alert" className="text-sm text-destructive">
              {messages.readError}
            </p>
          )}
        </ToolPanelCardContent>
        <ToolPanelCardFooter className="border-t py-3">
          <Button
            size="sm"
            type="button"
            disabled={!source.trim()}
            onClick={() => loadPatch(source, fileName)}
          >
            <FileDiff aria-hidden="true" data-icon="inline-start" />
            {messages.viewPatch}
          </Button>
        </ToolPanelCardFooter>
      </ToolPanelCard>

      {analysis && (
        <ToolPanelCard className="min-w-0">
          <CardHeader className="border-b pb-3">
            <h2
              ref={resultHeading}
              tabIndex={-1}
              className="flex scroll-mt-4 items-center gap-2 rounded-sm text-base font-medium focus:outline-2 focus:outline-ring"
            >
              <FileDiff
                aria-hidden="true"
                className="size-4 text-muted-foreground"
              />
              {messages.result}
            </h2>
          </CardHeader>
          {analysis.status === "ok" ? (
            <PatchResults
              key={result?.revision}
              files={analysis.files}
              messages={messages}
              lang={lang}
            />
          ) : (
            <ToolPanelCardContent>
              <p className="text-sm text-muted-foreground">
                {analysis.status === "invalidAtLine"
                  ? messages.invalidAtLine.replace(
                      "{line}",
                      new Intl.NumberFormat(lang).format(analysis.line)
                    )
                  : messages[analysis.status]}
              </p>
            </ToolPanelCardContent>
          )}
        </ToolPanelCard>
      )}
    </div>
  )
}
