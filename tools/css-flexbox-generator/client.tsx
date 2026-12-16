import { useEffect, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import type english from "./messages/en.json"

export type Messages = typeof english

const positions = ["flex-start", "center", "flex-end"]
const distribution = [
  ...positions,
  "space-between",
  "space-around",
  "space-evenly",
]
const controls = [
  [
    "flex-direction",
    "direction",
    ["row", "row-reverse", "column", "column-reverse"],
  ],
  ["flex-wrap", "wrap", ["nowrap", "wrap", "wrap-reverse"]],
  ["justify-content", "justify", distribution],
  ["align-items", "align", [...positions, "stretch", "baseline"]],
  ["align-content", "lines", [...distribution, "stretch"]],
] as const

const center = {
  "flex-direction": "row",
  "flex-wrap": "nowrap",
  "justify-content": "center",
  "align-items": "center",
  "align-content": "center",
  gap: 12,
  count: 3,
}
const presets = {
  center,
  toolbar: { ...center, "justify-content": "space-between", count: 2 },
  tags: {
    ...center,
    "flex-wrap": "wrap",
    "justify-content": "flex-start",
    "align-content": "flex-start",
    count: 6,
  },
}

export default function CssFlexboxGenerator({
  messages: m,
}: {
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [layout, setLayout] = useState(center)
  const wrapping = layout["flex-wrap"] !== "nowrap"
  const fields = controls.filter(
    ([name]) => name !== "align-content" || wrapping
  )
  const css = [
    ".container {",
    "  display: flex;",
    ...fields.map(([name]) => `  ${name}: ${layout[name]};`),
    `  gap: ${layout.gap}px;`,
    "}",
  ].join("\n")
  const column = layout["flex-direction"].startsWith("column")
  return (
    <fieldset
      disabled={!ready}
      className="group grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className="top-0 z-10 min-w-0 group-has-[:focus-visible]:static md:col-start-2 md:row-start-1 max-md:[@media(min-height:48rem)]:sticky">
        <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-3 sm:p-4">
          <span className="text-sm font-medium">{m.preview}</span>
          <div
            role="img"
            aria-label={m.preview}
            className="flex h-64 min-w-0 overflow-auto rounded-lg border border-dashed bg-muted/50"
            style={
              {
                flexDirection: layout["flex-direction"],
                flexWrap: layout["flex-wrap"],
                justifyContent: layout["justify-content"],
                alignItems: layout["align-items"],
                alignContent: wrapping ? layout["align-content"] : undefined,
                gap: layout.gap + "px",
              } as React.CSSProperties
            }
          >
            {Array.from({ length: layout.count }, (_, i) => (
              <div
                key={i}
                className="grid min-h-5 min-w-4 place-items-center rounded-md border border-indigo-500/60 bg-indigo-100 text-sm leading-4 font-semibold text-indigo-950 dark:bg-indigo-950 dark:text-indigo-100"
                style={{
                  flexBasis: column ? 60 : 92,
                  minWidth: column ? 54 + (i % 3) * 10 : undefined,
                  minHeight: column ? undefined : 40 + (i % 3) * 8,
                }}
              >
                {i + 1}
              </div>
            ))}
          </div>
          <label className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <span>
              {m.count} · {layout.count}
            </span>
            <input
              aria-label={m.count}
              className="h-8 min-w-0 flex-1 basis-24 cursor-pointer accent-primary"
              type="range"
              min={1}
              max={6}
              value={layout.count}
              onChange={(e) =>
                setLayout({ ...layout, count: e.currentTarget.valueAsNumber })
              }
            />
          </label>
        </div>
      </div>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 md:row-span-2">
        <div className="flex flex-wrap gap-2">
          {(["center", "toolbar", "tags"] as const).map((key) => (
            <Button
              key={key}
              variant="outline"
              className="h-auto min-h-10 max-w-full whitespace-normal"
              onClick={() => setLayout(presets[key])}
            >
              {m[key]}
            </Button>
          ))}
        </div>
        {fields.map(([name, label, values]) => (
          <label
            key={name}
            className="grid min-w-0 gap-1.5 text-sm font-medium"
          >
            <span className="flex flex-wrap justify-between gap-x-2">
              {m[label]}
              <code dir="ltr" className="text-xs text-muted-foreground">
                {name}
              </code>
            </span>
            <select
              dir="ltr"
              value={layout[name]}
              className="h-10 w-full min-w-0 rounded-md border border-input bg-background px-2 font-mono text-sm"
              onChange={(e) =>
                setLayout({ ...layout, [name]: e.currentTarget.value })
              }
            >
              {values.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
        ))}
        <label className="grid gap-1 text-sm font-medium">
          <span className="flex justify-between">
            {m.gap}
            <span dir="ltr" className="font-mono">
              {layout.gap}px
            </span>
          </span>
          <input
            aria-label={m.gap}
            aria-valuetext={layout.gap + "px"}
            className="h-8 w-full min-w-0 cursor-pointer accent-primary"
            type="range"
            min={0}
            max={24}
            value={layout.gap}
            onChange={(e) =>
              setLayout({ ...layout, gap: e.currentTarget.valueAsNumber })
            }
          />
        </label>
      </div>
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 md:col-start-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">CSS</span>
          <ToolCopyButton
            key={css}
            value={css}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <pre
          dir="ltr"
          className="rounded-lg bg-muted p-3 font-mono text-sm whitespace-pre-wrap select-all"
        >
          {css}
        </pre>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </div>
    </fieldset>
  )
}
