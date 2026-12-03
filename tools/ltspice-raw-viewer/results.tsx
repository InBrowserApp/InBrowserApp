import { useEffect, useId, useMemo, useRef, useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { WaveformChart } from "./chart"
import type { Samples } from "./core/raw"
import { exportCsv, runs, type Mode } from "./core/waveform"
import type { Messages } from "./types"

const selectStyle =
  "h-10 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"

export function Results({
  data,
  filename,
  lang,
  m,
  reading,
}: {
  data: Samples
  filename: string
  lang: string
  m: Messages
  reading: boolean
}) {
  const id = useId()
  const ranges = useMemo(() => runs(data), [data])
  const base = data.axis ? 1 : 0
  const output = data.variables.findIndex(
    (variable, index) => index >= base && /^v\(out\)$/i.test(variable.name)
  )
  const [signal, setSignal] = useState(output < 0 ? base : output)
  const [run, setRun] = useState(0)
  const [mode, setMode] = useState<Mode>("magnitude")
  const [log, setLog] = useState(data.logarithmic)
  const [width, setWidth] = useState(740)
  const area = useRef<HTMLDivElement>(null)
  const range = ranges[run]!
  const allowLog =
    data.axis?.kind === "frequency" &&
    data.x(range.start) > 0 &&
    data.x(range.end - 1) > 0
  const numbering = new Intl.NumberFormat(lang)

  useEffect(() => {
    const node = area.current!
    const observer = new ResizeObserver(([entry]) => {
      if (entry?.contentRect.width)
        setWidth(Math.max(240, Math.floor(entry.contentRect.width)))
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  function download() {
    const stem = filename.replace(/\.[^.]+$/, "")
    const trace = data.variables[signal]!.name.replace(
      /[^\p{L}\p{N}_]+/gu,
      "-"
    ).replace(/^-|-$/g, "")
    const runSuffix = ranges.length > 1 ? `-run-${run + 1}` : ""
    downloadBlob(
      exportCsv(data, signal, range),
      `${stem}-${trace || "signal"}${runSuffix}.csv`
    )
  }

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <div className="flex flex-wrap items-end gap-3">
          <div className="grid min-w-32 flex-1 basis-44 gap-1.5">
            <label htmlFor={id} className="text-sm font-medium">
              {m.signal}
            </label>
            <select
              id={id}
              dir="auto"
              className={selectStyle}
              value={signal}
              onChange={(event) => setSignal(Number(event.target.value))}
            >
              {data.variables.slice(base).map(({ name }, index) => (
                <option key={index} value={index + base}>
                  {name}
                </option>
              ))}
            </select>
          </div>
          {ranges.length > 1 && (
            <div className="grid min-w-32 flex-1 basis-36 gap-1.5">
              <label htmlFor={`${id}-run`} className="text-sm font-medium">
                {m.run}
              </label>
              <select
                id={`${id}-run`}
                className={selectStyle}
                value={run}
                onChange={(event) => setRun(Number(event.target.value))}
              >
                {ranges.map(({ start }, index) => (
                  <option value={index} key={start}>
                    {m.runNumber.replace(
                      "{number}",
                      numbering.format(index + 1)
                    )}
                  </option>
                ))}
              </select>
            </div>
          )}
          <Button
            className="min-h-10"
            type="button"
            disabled={reading}
            onClick={download}
          >
            <Download aria-hidden="true" /> {m.download}
          </Button>
        </div>
        {(data.complex || allowLog || data.plot) && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {data.complex && (
              <div className="flex flex-wrap gap-2">
                {(["magnitude", "phase"] as const).map((kind) => (
                  <Button
                    key={kind}
                    size="sm"
                    type="button"
                    variant={mode === kind ? "secondary" : "outline"}
                    aria-pressed={mode === kind}
                    onClick={() => setMode(kind)}
                  >
                    {m[kind]}
                  </Button>
                ))}
              </div>
            )}
            {allowLog && (
              <label className="inline-flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={log}
                  onChange={(event) => setLog(event.target.checked)}
                  className="size-4 accent-primary"
                />
                {m.logFrequency}
              </label>
            )}
            {data.plot && (
              <bdi className="ms-auto rounded bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
                {data.plot}
              </bdi>
            )}
          </div>
        )}
        <div ref={area} className="min-w-0">
          <WaveformChart
            data={data}
            signal={signal}
            range={range}
            mode={mode}
            log={allowLog && log}
            width={width}
            m={m}
            lang={lang}
          />
        </div>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
