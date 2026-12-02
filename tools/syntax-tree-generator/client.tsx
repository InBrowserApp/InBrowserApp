import { useEffect, useId, useMemo, useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Trash2 } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { parseSyntaxTree } from "./core/syntax-tree"
import { labelFontSize, layoutSyntaxTree } from "./core/tree-layout"

import type Messages from "./messages/en.json"

const example = "[S\n  [NP [Det The] [N cat]]\n  [VP [V slept]]\n]"
const labelFontFamily = "system-ui, sans-serif"

export default function SyntaxTreeGenerator({
  messages,
  language,
}: Readonly<{ messages: typeof Messages; language: string }>) {
  const id = useId()
  const input = useRef<HTMLTextAreaElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const [source, setSource] = useState(example)
  const [measureLabel, setMeasureLabel] = useState<(label: string) => number>()
  const result = useMemo(() => parseSyntaxTree(source), [source])
  const diagram = useMemo(
    () =>
      result.kind === "tree"
        ? layoutSyntaxTree(result.tree, measureLabel)
        : null,
    [result, measureLabel]
  )

  useEffect(() => {
    const context = document.createElement("canvas").getContext("2d")
    if (!context) return

    context.font = `${labelFontSize}px ${labelFontFamily}`
    context.textAlign = "center"
    setMeasureLabel(() => (label: string) => {
      const { width, actualBoundingBoxLeft, actualBoundingBoxRight } =
        context.measureText(label)
      return Math.max(
        width,
        2 * actualBoundingBoxLeft,
        2 * actualBoundingBoxRight
      )
    })
  }, [])

  function download() {
    const xml = new XMLSerializer().serializeToString(svg.current!).replace(
      // oxlint-disable-next-line no-control-regex -- XML 1.0 forbids these code points.
      /[\u0000-\u0008\u000b\u000c\u000e-\u001f\ud800-\udfff\ufffe\uffff]/gu,
      "\ufffd"
    )
    downloadBlob(
      new Blob([xml], { type: "image/svg+xml;charset=utf-8" }),
      "syntax-tree.svg"
    )
  }

  function updateSource(next: string) {
    setSource(next)
    input.current!.focus({ preventScroll: true })
  }

  let feedback = messages.empty
  if (result.kind === "error") {
    const lines = source.slice(0, result.offset).split("\n")
    const format = new Intl.NumberFormat(language)
    const location = messages.location
      .replace("{line}", format.format(lines.length))
      .replace("{column}", format.format(Array.from(lines.at(-1)!).length + 1))
    feedback = `${messages.errors[result.error]} ${location}`
  }

  return (
    <Card className="min-w-0">
      <CardContent className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="grid min-w-0 content-start gap-2.5">
          <div className="flex min-h-10 flex-wrap items-center justify-between gap-x-3">
            <label htmlFor={id} className="font-medium">
              {messages.notation}
            </label>
            {source ? (
              <Button
                type="button"
                variant="ghost"
                onClick={() => updateSource("")}
              >
                <Trash2 data-icon="inline-start" aria-hidden="true" />
                {messages.clear}
              </Button>
            ) : (
              <Button
                type="button"
                variant="ghost"
                onClick={() => updateSource(example)}
              >
                {messages.example}
              </Button>
            )}
          </div>
          <Textarea
            ref={input}
            id={id}
            dir="auto"
            rows={9}
            spellCheck={false}
            autoCapitalize="off"
            aria-invalid={result.kind === "error"}
            aria-describedby={diagram ? undefined : `${id}-feedback`}
            className="field-sizing-fixed h-45 font-mono leading-relaxed lg:h-70"
            value={source}
            placeholder={messages.placeholder}
            onChange={(event) => setSource(event.currentTarget.value)}
          />
        </div>
        <div className="grid min-w-0 content-start gap-2.5">
          <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
            <h2 id={`${id}-preview`} className="font-medium">
              {messages.preview}
            </h2>
            <Button
              type="button"
              variant="outline"
              onClick={download}
              disabled={!diagram}
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              {messages.download}
            </Button>
          </div>
          {diagram ? (
            <div
              role="region"
              aria-labelledby={`${id}-preview`}
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keep larger diagrams keyboard-scrollable.
              tabIndex={0}
              dir="ltr"
              className="min-h-52 overflow-auto rounded-lg border bg-muted/20 px-2 py-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset lg:h-70"
            >
              <svg
                ref={svg}
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-labelledby={`${id}-svg`}
                width={diagram.width}
                height={diagram.height}
                viewBox={`0 0 ${diagram.width} ${diagram.height}`}
                className="mx-auto block h-auto max-w-full text-foreground"
                style={{ minWidth: `${diagram.width * 0.8}px` }}
                color="#18181b"
              >
                <title id={`${id}-svg`}>{messages.preview}</title>
                <g stroke="currentColor" strokeWidth={1.3} opacity={0.65}>
                  {diagram.edges.map(({ from, to }) => (
                    <line
                      key={`${to.x},${to.y}`}
                      x1={from.x}
                      y1={from.y + 12}
                      x2={to.x}
                      y2={to.y - 12}
                    />
                  ))}
                </g>
                <g
                  fill="currentColor"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontFamily={labelFontFamily}
                  fontSize={labelFontSize}
                >
                  {diagram.nodes.map(({ x, y, label }) => (
                    <text
                      key={`${x},${y}`}
                      x={x}
                      y={y}
                      style={{ unicodeBidi: "plaintext" }}
                    >
                      {label}
                    </text>
                  ))}
                </g>
              </svg>
            </div>
          ) : (
            <div className="grid min-h-52 place-items-center rounded-lg border bg-muted/20 p-5 text-center lg:h-70">
              <p
                id={`${id}-feedback`}
                role="status"
                className="max-w-sm text-sm text-muted-foreground"
              >
                {feedback}
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
