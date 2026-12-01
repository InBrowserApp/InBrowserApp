import { useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { CardHeader } from "@workspace/ui/components/ui/card"
import { Braces, Code } from "@workspace/ui/icons"

import { GridPreview } from "./components/grid-preview"
import { Settings } from "./components/settings"
import { areaAt, createArea, gridCode, presets, resizeGrid } from "./core/grid"

import type { Cell, Layout } from "./core/grid"
import type { Messages } from "./messages"

type Selection =
  | { kind: "placing"; cell: Cell; overlaps: boolean }
  | { kind: "editing"; cell: Cell }

export default function CssGridGenerator({ messages }: { messages: Messages }) {
  const [layout, setLayout] = useState<Layout>(presets.pagePreset)
  const [selection, setSelection] = useState<Selection>()
  const code = gridCode(layout)
  const activeArea =
    selection?.kind === "editing"
      ? areaAt(layout.areas, selection.cell)
      : undefined

  function selectCell(cell: Cell) {
    if (selection?.kind === "placing") {
      const next = createArea(layout.areas, selection.cell, cell)
      if (!next) {
        setSelection({ ...selection, overlaps: true })
        return
      }
      setLayout({ ...layout, areas: [...layout.areas, next] })
      setSelection({ kind: "editing", cell: next.start })
      return
    }
    const existing = areaAt(layout.areas, cell)
    setSelection(
      existing
        ? { kind: "editing", cell: existing.start }
        : { kind: "placing", cell, overlaps: false }
    )
  }

  return (
    <div className="grid gap-4">
      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.2fr)]">
        <Settings
          layout={layout}
          messages={messages}
          onPreset={(preset) => {
            setLayout(preset)
            setSelection(undefined)
          }}
          onCount={(axis, count) => {
            setLayout(resizeGrid(layout, axis, count))
            setSelection(undefined)
          }}
          onTrack={(axis, index, value) => {
            setLayout({
              ...layout,
              [axis]: layout[axis].map((track, position) =>
                position === index ? value : track
              ),
            })
          }}
          onGap={(key, value) => setLayout({ ...layout, [key]: value })}
        />
        <GridPreview
          layout={layout}
          anchor={selection?.kind === "placing" ? selection.cell : undefined}
          activeArea={activeArea}
          overlaps={selection?.kind === "placing" && selection.overlaps}
          messages={messages}
          onSelect={selectCell}
          onCancel={() => setSelection(undefined)}
          onRename={(area, name) => {
            setLayout({
              ...layout,
              areas: layout.areas.map((entry) =>
                entry === area ? { ...area, name } : entry
              ),
            })
          }}
          onRemove={(area) => {
            setLayout({
              ...layout,
              areas: layout.areas.filter((entry) => entry !== area),
            })
            setSelection(undefined)
          }}
        />
      </div>

      <div className="grid min-w-0 gap-4 lg:grid-cols-2">
        {(["css", "html"] as const).map((format) => {
          const Icon = format === "css" ? Braces : Code
          const empty = format === "html" && layout.areas.length === 0
          return (
            <ToolPanelCard key={format} className="min-w-0">
              <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                <h2 className="flex items-center gap-2 text-base font-medium">
                  <Icon
                    aria-hidden="true"
                    className="size-4 text-muted-foreground"
                  />
                  {messages[format]}
                </h2>
                <ToolCopyButton
                  value={empty ? "" : (code?.[format] ?? "")}
                  copyLabel={
                    format === "css" ? messages.copyCss : messages.copyHtml
                  }
                  copiedLabel={messages.copied}
                />
              </CardHeader>
              <ToolPanelCardContent>
                {empty ? (
                  <p className="text-sm text-muted-foreground">
                    {messages.emptyHtml}
                  </p>
                ) : (
                  <pre
                    dir="ltr"
                    data-testid={`${format}-output`}
                    className="max-h-96 min-h-24 overflow-auto rounded-lg border bg-muted/25 p-3 font-mono text-xs leading-5"
                  >
                    <code>{code?.[format]}</code>
                  </pre>
                )}
              </ToolPanelCardContent>
            </ToolPanelCard>
          )
        })}
      </div>
    </div>
  )
}
