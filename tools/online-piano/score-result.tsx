import { useEffect, useId, useState } from "react"
import { scorePagePreviewBlob } from "@workspace/score-export/pages"
import { ScorePagePreview } from "@workspace/ui/components/tool/score-page-preview"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useScoreDownload } from "@workspace/ui/lib/use-score-download"

import type English from "./messages/en.json"

export const selectClass =
  "h-10 min-w-0 max-w-full rounded-md border border-input bg-background px-2 text-sm focus-visible:outline-2 focus-visible:outline-ring"

type Score = { xml: File; pages?: SVGSVGElement[] | null } | "unreadable"
type Result = { midi: Uint8Array<ArrayBuffer>; grid: 8 | 16; score: Score }

export function ScoreResult({
  midi,
  language,
  messages: m,
}: {
  midi: Uint8Array<ArrayBuffer>
  language: string
  messages: typeof English
}) {
  const gridId = useId()
  const [grid, setGrid] = useState<8 | 16>(16)
  const [result, setResult] = useState<Result>()
  const { status, reset, save } = useScoreDownload()
  const current =
    result?.midi === midi && result.grid === grid ? result.score : undefined
  const score = current === "unreadable" ? undefined : current

  useEffect(() => {
    let active = true

    function finish(next: Score) {
      if (active) setResult({ midi, grid, score: next })
    }

    async function convert() {
      let xml: File
      try {
        const { midiToMusicXml } = await import("@workspace/midi-notation")
        if (!active) return
        const converted = midiToMusicXml(midi, grid, m.takeTitle, m.part)
        if ("error" in converted) {
          finish("unreadable")
          return
        }
        xml = new File([converted.xml], "piano-recording.musicxml", {
          type: "application/vnd.recordare.musicxml+xml",
        })
      } catch {
        finish("unreadable")
        return
      }
      finish({ xml })
      try {
        const { renderMusicXmlScore } =
          await import("@workspace/score-export/musicxml")
        if (!active) return
        const { pages } = await renderMusicXmlScore(xml, {
          cropWhitespace: true,
        })
        finish({ xml, pages })
      } catch {
        finish({ xml, pages: null })
      }
    }

    void convert()
    return () => {
      active = false
    }
  }, [midi, grid, m.takeTitle, m.part])

  function downloadPdf() {
    if (!score?.pages) return
    const { xml } = score
    void save(async () => {
      const [{ renderMusicXmlPages }, { exportScore }] = await Promise.all([
        import("@workspace/score-export/musicxml"),
        import("@workspace/score-export"),
      ])
      const pages = await renderMusicXmlPages(xml)
      return exportScore(pages, "pdf", "piano-recording", language)
    })
  }

  return (
    <div className="space-y-3 px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="flex flex-wrap items-end gap-2">
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor={gridId}>{m.grid}</Label>
          <select
            id={gridId}
            value={grid}
            className={selectClass}
            onChange={(event) => {
              reset()
              setGrid(event.currentTarget.value === "8" ? 8 : 16)
            }}
          >
            <option value={8}>{m.eighthNotes}</option>
            <option value={16}>{m.sixteenthNotes}</option>
          </select>
        </div>
        {score && (
          <Button
            type="button"
            variant="outline"
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => downloadBlob(score.xml, score.xml.name)}
          >
            <Download aria-hidden="true" data-icon="inline-start" />
            {m.downloadXml}
          </Button>
        )}
        {score?.pages && (
          <Button
            type="button"
            variant="outline"
            className="h-auto min-h-10 whitespace-normal"
            disabled={status === "busy"}
            onClick={downloadPdf}
          >
            <Download aria-hidden="true" data-icon="inline-start" />
            {status === "busy" ? m.downloadBusy : m.downloadPdf}
          </Button>
        )}
      </div>
      {score?.pages && (
        <ScorePagePreview
          pages={score.pages}
          makePreview={scorePagePreviewBlob}
          language={language}
          messages={{
            preview: m.score,
            page: m.pageCount.replace("{current}", "{page}"),
            previous: m.previousPage,
            next: m.nextPage,
          }}
        />
      )}
      {(!current || (score && score.pages === undefined)) && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.buildingScore}
        </p>
      )}
      {(current === "unreadable" || score?.pages === null) && (
        <p role="alert" className="text-sm text-destructive">
          {current === "unreadable" ? m.scoreError : m.previewError}
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="text-sm text-destructive">
          {m.downloadError}
        </p>
      )}
    </div>
  )
}
