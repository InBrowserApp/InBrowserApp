import { useEffect, useRef, useState } from "react"

import { useTextFileImport } from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { ArrowLeftRight, FileJson2, Split } from "@workspace/ui/icons"

import { ComparisonResults } from "./components/results"
import { SpecEditor } from "./components/spec-editor"
import { compareSpecifications, type Comparison } from "./core/compare"
import { sample } from "./sample"
import type { Messages } from "./messages"

type Side = "baseline" | "candidate"
type Draft = { source: string; fileName?: string }
type Drafts = Record<Side, Draft>
type FileErrors = Partial<Record<Side, boolean>>
const sides: Side[] = ["baseline", "candidate"]

export default function OpenApiDiff({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const [drafts, setDrafts] = useState<Drafts>({
    baseline: { source: "" },
    candidate: { source: "" },
  })
  const [fileErrors, setFileErrors] = useState<FileErrors>({})
  const [comparison, setComparison] = useState<Comparison>()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const baselineImport = useTextFileImport()
  const candidateImport = useTextFileImport()
  const imports = { baseline: baselineImport, candidate: candidateImport }

  useEffect(() => {
    headingRef.current?.focus()
  }, [comparison])

  function update(side: Side, draft: Draft) {
    setDrafts((previous) => ({ ...previous, [side]: draft }))
    setFileErrors((previous) => ({ ...previous, [side]: false }))
    setComparison(undefined)
  }

  function compare(drafts: Drafts) {
    return compareSpecifications(
      drafts.baseline.source,
      drafts.candidate.source
    )
  }

  function replace(drafts: Drafts, nextComparison?: Comparison) {
    baselineImport.cancel()
    candidateImport.cancel()
    setDrafts(drafts)
    setFileErrors({})
    setComparison(nextComparison)
  }

  function errorFor(side: Side) {
    if (fileErrors[side]) return messages.fileError
    const code =
      comparison && "errors" in comparison ? comparison.errors[side] : undefined
    return code ? messages[code] : undefined
  }

  const ready = drafts.baseline.source.trim() && drafts.candidate.source.trim()

  return (
    <div className="space-y-5">
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          setFileErrors({})
          setComparison(
            compareSpecifications(
              drafts.baseline.source,
              drafts.candidate.source
            )
          )
        }}
      >
        <div className="grid min-w-0 gap-3 md:grid-cols-2">
          {sides.map((side) => (
            <SpecEditor
              key={side}
              label={messages[side]}
              value={drafts[side].source}
              fileName={drafts[side].fileName}
              error={errorFor(side)}
              messages={messages}
              onChange={(source) => {
                imports[side].cancel()
                update(side, { source })
              }}
              onFile={(file) => {
                void imports[side].read(
                  file,
                  (source) => update(side, { source, fileName: file.name }),
                  () =>
                    setFileErrors((previous) => ({ ...previous, [side]: true }))
                )
              }}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="submit" disabled={!ready}>
            <Split aria-hidden="true" data-icon="inline-start" />
            {messages.compare}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              replace({
                baseline: { source: sample.baseline },
                candidate: { source: sample.candidate },
              })
            }
          >
            <FileJson2 aria-hidden="true" data-icon="inline-start" />
            {messages.useSample}
          </Button>
          <Button
            type="button"
            variant="ghost"
            disabled={!drafts.baseline.source && !drafts.candidate.source}
            onClick={() => {
              const next = {
                baseline: drafts.candidate,
                candidate: drafts.baseline,
              }
              replace(
                next,
                comparison && "changes" in comparison
                  ? compare(next)
                  : undefined
              )
            }}
          >
            <ArrowLeftRight aria-hidden="true" data-icon="inline-start" />
            {messages.swap}
          </Button>
        </div>
      </form>
      {comparison && "changes" in comparison && (
        <ComparisonResults
          lang={lang}
          messages={messages}
          changes={comparison.changes}
          headingRef={headingRef}
        />
      )}
    </div>
  )
}
