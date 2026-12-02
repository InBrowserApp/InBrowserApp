import { useEffect, useId, useRef, useState } from "react"
import abcjs from "abcjs"
import { ScoreDownloadMenu } from "@workspace/ui/components/tool/score-download-menu"
import { writeDrumAbc } from "./core/notation"
import type { Pattern } from "./core/pattern"
import type English from "./messages/en.json"

export function DrumNotation({
  pattern,
  tempo,
  canDownload,
  language,
  messages: m,
}: {
  pattern: Pattern
  tempo: number
  canDownload: boolean
  language: string
  messages: typeof English
}) {
  const id = useId()
  const host = useRef<HTMLDivElement>(null)
  const staff = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(600)
  const [error, setError] = useState(false)
  const abc = writeDrumAbc(pattern, tempo)

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.max(220, Math.round(entry!.contentRect.width)))
    })
    observer.observe(host.current!)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const target = staff.current!
    try {
      abcjs.renderAbc(target, abc, {
        staffwidth: width - 20,
        expandToWidest: true,
        paddingleft: 10,
        paddingright: 10,
        paddingtop: 8,
        paddingbottom: 8,
        ariaLabel: m.notation,
      })
      setError(false)
    } catch {
      target.replaceChildren()
      setError(true)
    }
  }, [abc, width, m.notation])

  return (
    <section aria-labelledby={id} className="grid min-w-0 gap-2 border-t pt-3">
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
        <h2 id={id} className="text-base font-semibold">
          {m.notation}
        </h2>
        {canDownload && (
          <ScoreDownloadMenu
            messages={{
              download: m.downloadScore,
              downloadBusy: m.downloadBusy,
              downloadError: m.downloadError,
            }}
            onScore={async (format) => {
              const { exportAbc } = await import("@workspace/score-export/abc")
              const source = writeDrumAbc(pattern, tempo, {
                title: m.notation,
                legend: m.scoreLegend,
              })
              return exportAbc(source, format, "drum-score", language)
            }}
          />
        )}
      </div>
      <div
        ref={host}
        dir="ltr"
        className="min-h-24 overflow-x-auto rounded-lg border bg-white text-black"
      >
        {error && (
          <p role="alert" dir="auto" className="p-3 text-sm text-red-700">
            {m.notationError}
          </p>
        )}
        <div ref={staff} className="overflow-visible! [&_svg]:block" />
      </div>
      <p className="text-sm text-muted-foreground">{m.scoreLegend}</p>
    </section>
  )
}
