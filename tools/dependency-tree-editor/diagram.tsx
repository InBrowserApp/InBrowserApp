import { useEffect, useId, useMemo, useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { fontSize, layoutTree } from "./core/layout"

import type { Word } from "./core/conllu"
import type Messages from "./messages/en.json"

const fontFamily = "system-ui, sans-serif"

export default function Diagram({
  words,
  messages,
}: Readonly<{
  words: Word[]
  messages: Pick<typeof Messages, "diagram" | "svg" | "emptyDiagram">
}>) {
  const id = useId()
  const svg = useRef<SVGSVGElement>(null)
  const [measure, setMeasure] = useState<(label: string) => number>()
  const { minX, width, baseline, nodes, arcs, laneSpacing } = useMemo(
    () => layoutTree(words, measure),
    [words, measure]
  )
  const height = baseline + 62
  const roots = nodes.filter((node) => node.head === 0)
  const hasEdges = Boolean(arcs.length || roots.length)

  useEffect(() => {
    const context = document.createElement("canvas").getContext("2d")
    if (!context) return
    context.font = `${fontSize}px ${fontFamily}`
    context.textAlign = "center"
    setMeasure(() => (label: string) => {
      const { width, actualBoundingBoxLeft, actualBoundingBoxRight } =
        context.measureText(label)
      return Math.max(
        width,
        2 * actualBoundingBoxLeft,
        2 * actualBoundingBoxRight
      )
    })
  }, [])

  function downloadSvg() {
    const text = new XMLSerializer().serializeToString(svg.current!).replace(
      // oxlint-disable-next-line no-control-regex -- Keep labels valid in standalone XML.
      /[\u0000-\u0008\u000b\u000c\u000e-\u001f\ud800-\udfff\ufffe\uffff]/gu,
      "\ufffd"
    )
    downloadBlob(
      new Blob([text], { type: "image/svg+xml;charset=utf-8" }),
      "dependency-tree.svg"
    )
  }

  return (
    <div className="grid min-w-0 content-start gap-2.5">
      <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
        <h2 id={`${id}-heading`} className="font-medium">
          {messages.diagram}
        </h2>
        <Button
          type="button"
          variant="outline"
          onClick={downloadSvg}
          disabled={!hasEdges}
        >
          <Download data-icon="inline-start" aria-hidden="true" />
          {messages.svg}
        </Button>
      </div>
      <div
        role="region"
        aria-labelledby={`${id}-heading`}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Wide trees can be panned with the keyboard.
        tabIndex={0}
        dir="ltr"
        className="max-h-100 min-h-48 overflow-auto rounded-lg border bg-muted/20 p-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <svg
          ref={svg}
          role="img"
          xmlns="http://www.w3.org/2000/svg"
          aria-labelledby={`${id}-title`}
          viewBox={`${minX} 0 ${width} ${height}`}
          width={width}
          height={height}
          color="#18181b"
          className="mx-auto block h-auto max-w-full text-foreground"
          style={{ minWidth: `${width * 0.8}px` }}
        >
          <title id={`${id}-title`}>{messages.diagram}</title>
          <defs>
            <marker
              id={`${id}-arrow`}
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 0 L 8 4 L 0 8 Z" fill="currentColor" />
            </marker>
          </defs>
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            markerEnd={`url(#${id}-arrow)`}
          >
            {arcs.map((arc) => {
              const control = baseline - ((arc.lane + 1) * laneSpacing * 4) / 3
              return (
                <path
                  key={arc.id}
                  d={`M ${arc.from} ${baseline} C ${arc.from} ${control} ${arc.to} ${control} ${arc.to} ${baseline}`}
                />
              )
            })}
            {roots.map((node) => (
              <path key={node.id} d={`M ${node.x} 21 V ${baseline}`} />
            ))}
          </g>
          <g
            fill="currentColor"
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily={fontFamily}
          >
            {arcs.map((arc) => (
              <text
                key={arc.id}
                x={(arc.from + arc.to) / 2}
                y={baseline - (arc.lane + 1) * laneSpacing - 9}
                fontSize="12"
                style={{ unicodeBidi: "plaintext" }}
              >
                {arc.label}
              </text>
            ))}
            {roots.map((node) => (
              <text key={node.id} x={node.x} y="12" fontSize="12">
                {node.relation}
              </text>
            ))}
            {nodes.map((node) => (
              <g key={node.id}>
                <text
                  x={node.x}
                  y={baseline + 19}
                  fontSize={fontSize}
                  style={{ unicodeBidi: "plaintext" }}
                >
                  {node.form}
                </text>
                <text x={node.x} y={baseline + 38} fontSize="11" opacity="0.65">
                  {node.id}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </div>
      {!hasEdges && (
        <p className="text-sm text-muted-foreground">{messages.emptyDiagram}</p>
      )}
    </div>
  )
}
