import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Scissors } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { type Embroidery, readEmbroidery } from "./core/embroidery"
import { confirmationPng, drawStitches, swatch } from "./core/render"
import type englishMessages from "./messages/en.json"
import sampleUrl from "./wildflower.pes?url"

type Messages = typeof englishMessages
type OpenedDesign = { name: string; design: Embroidery; sample: boolean }

export default function EmbroideryViewer({
  messages,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [opened, setOpened] = useState<OpenedDesign>()
  const [selected, setSelected] = useState<number | null>(null)
  const [reading, setReading] = useState(false)
  const [error, setError] = useState(false)
  const [exportError, setExportError] = useState(false)
  const request = useRef(0)
  const canvas = useRef<HTMLCanvasElement>(null)
  const design = opened?.design

  useEffect(() => {
    const surface = canvas.current
    const context = surface?.getContext("2d")
    if (surface && context && design) {
      drawStitches(context, design, surface.width, surface.height, selected)
    }
  }, [design, selected])

  async function open(
    name: string,
    read: () => Promise<ArrayBuffer>,
    sample = false
  ) {
    const id = ++request.current
    setReading(true)
    setError(false)
    setExportError(false)
    try {
      const buffer = await read()
      if (id !== request.current) return
      setOpened({ name, design: readEmbroidery(buffer), sample })
      setSelected(null)
    } catch {
      if (id === request.current) setError(true)
    } finally {
      if (id === request.current) setReading(false)
    }
  }

  const numbers = new Intl.NumberFormat(lang)
  const measurements = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 1,
    style: "unit",
    unit: "millimeter",
    unitDisplay: "short",
  })
  const size = design
    ? `${numbers.format(design.bounds.width / 10)} × ${measurements.format(design.bounds.height / 10)}`
    : ""
  const note = design?.threads.some(({ color }) => !color)
    ? messages.illustrativeColors
    : ""

  async function save({ name, design }: OpenedDesign) {
    setExportError(false)
    try {
      const png = await confirmationPng({
        design,
        name,
        size,
        count: numbers.format(design.stitches),
        note,
        formatIndex: (index) => numbers.format(index),
        messages,
      })
      if (!png) throw new Error("Could not encode PNG")
      downloadBlob(png, `${name.replace(/\.(dst|pes)$/i, "")}-confirmation.png`)
    } catch {
      setExportError(true)
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <FileDropPicker
        accept=".dst,.pes"
        formats="Tajima · Brother"
        icon={Scissors}
        name={opened?.name ?? ""}
        compactName
        labels={{
          chooseFile: messages.chooseFile,
          changeFile: messages.replaceFile,
          dropHint: messages.dropFile,
        }}
        onFile={(file) => void open(file.name, () => file.arrayBuffer())}
        example={{
          label: messages.trySample,
          onClick: () =>
            void open(
              "wildflower.pes",
              async () => {
                const response = await fetch(sampleUrl)
                return response.arrayBuffer()
              },
              true
            ),
        }}
      />
      {reading && (
        <p role="status" className="text-sm text-muted-foreground">
          {messages.reading}
        </p>
      )}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {messages.invalidFile}
        </p>
      )}

      {design && opened && (
        <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.42fr)]">
          <ToolPanelCard>
            <ToolPanelCardContent className="gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-semibold">{messages.preview}</h2>
                  {opened.sample && (
                    <p className="text-sm text-muted-foreground">
                      {messages.sample}
                    </p>
                  )}
                </div>
                <Button
                  type="button"
                  onClick={() => void save(opened)}
                  className="min-h-10"
                >
                  <Download aria-hidden="true" />
                  {messages.download}
                </Button>
              </div>
              <canvas
                ref={canvas}
                width={1100}
                height={730}
                role="img"
                aria-label={messages.preview}
                className="block h-auto w-full rounded-md border bg-muted"
              />
              <dl className="flex flex-wrap gap-x-8 gap-y-2">
                <div>
                  <dt className="text-sm text-muted-foreground">
                    {messages.dimensions}
                  </dt>
                  <dd className="font-semibold tabular-nums">
                    <bdi>{size}</bdi>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">
                    {messages.stitches}
                  </dt>
                  <dd className="font-semibold tabular-nums">
                    {numbers.format(design.stitches)}
                  </dd>
                </div>
              </dl>
              {exportError && (
                <p role="alert" className="text-sm text-destructive">
                  {messages.exportFailed}
                </p>
              )}
            </ToolPanelCardContent>
          </ToolPanelCard>

          <ToolPanelCard>
            <ToolPanelCardContent className="gap-3">
              <h2 className="font-semibold">{messages.threadOrder}</h2>
              <Button
                type="button"
                variant={selected === null ? "outline" : "ghost"}
                aria-pressed={selected === null}
                className="h-auto min-h-10 justify-start text-start whitespace-normal"
                onClick={() => setSelected(null)}
              >
                {messages.showAll}
              </Button>
              <ol className="flex max-h-72 flex-col gap-1 overflow-y-auto p-1">
                {design.threads.map(({ color }, index) => (
                  <li key={index}>
                    <Button
                      type="button"
                      variant={selected === index ? "secondary" : "ghost"}
                      aria-pressed={selected === index}
                      onClick={() => setSelected(index)}
                      className="h-auto min-h-10 w-full justify-start whitespace-normal"
                    >
                      <span
                        className="size-5 shrink-0 rounded-full border border-black/25"
                        aria-hidden="true"
                        style={{ backgroundColor: swatch(color, index) }}
                      />
                      <span className="min-w-0 flex-1 text-start wrap-anywhere">
                        {messages.threadStep.replace(
                          "{number}",
                          numbers.format(index + 1)
                        )}
                      </span>
                      <bdi className="font-mono text-xs text-muted-foreground">
                        {color?.toUpperCase() ?? "—"}
                      </bdi>
                    </Button>
                  </li>
                ))}
              </ol>
              {note && <p className="text-sm text-muted-foreground">{note}</p>}
            </ToolPanelCardContent>
          </ToolPanelCard>
        </div>
      )}
    </div>
  )
}
