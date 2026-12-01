import { Fragment, useId, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { CardHeader } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { ArrowLeftRight, Ruler } from "@workspace/ui/icons"

import { convert, readFontSize, units } from "./core/convert"

import type { Source } from "./core/convert"
import type { Messages } from "./messages"

const bases = [
  { key: "root", hint: "rootHint", error: "rootError" },
  { key: "reference", hint: "referenceHint", error: "referenceError" },
] as const

export default function CssUnitConverter({ messages }: { messages: Messages }) {
  const [source, setSource] = useState<Source>({ unit: "px", text: "24" })
  const [fontSizes, setFontSizes] = useState({ root: "16", reference: "16" })
  const hintId = useId()
  const editHint = useId()
  const sizes = {
    root: readFontSize(fontSizes.root),
    reference: readFontSize(fontSizes.reference),
  }
  const { values, error } = convert(source, sizes.root, sizes.reference)

  return (
    <div className="grid min-w-0 gap-4 lg:grid-cols-2">
      <ToolPanelCard className="min-w-0">
        <CardHeader className="border-b pb-4">
          <h2 className="flex items-center gap-2 text-base font-medium">
            <ArrowLeftRight
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
            {messages.conversion}
          </h2>
        </CardHeader>
        <ToolPanelCardContent className="gap-3">
          <p id={editHint} className="text-sm text-muted-foreground">
            {messages.editAny}
          </p>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-2 gap-y-3">
            {units.map((unit) => {
              const value = values[unit]
              return (
                <Fragment key={unit}>
                  <label className="grid min-w-0 gap-1.5 text-sm font-medium">
                    <bdi dir="ltr" className="font-mono">
                      {unit}
                    </bdi>
                    <Input
                      dir="ltr"
                      type="number"
                      step="any"
                      value={source.unit === unit ? source.text : (value ?? "")}
                      aria-describedby={editHint}
                      aria-invalid={
                        source.unit === unit && error === "valueError"
                      }
                      onChange={(event) =>
                        setSource({ unit, text: event.currentTarget.value })
                      }
                    />
                  </label>
                  <ToolCopyButton
                    value={value === undefined ? "" : `${value}${unit}`}
                    copyLabel={messages.copy.replace("{unit}", unit)}
                    copiedLabel={messages.copied}
                  />
                </Fragment>
              )
            })}
          </div>
          {error && (
            <p role="status" className="text-sm text-destructive">
              {messages[error]}
            </p>
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>

      <ToolPanelCard className="min-w-0">
        <CardHeader className="border-b pb-4">
          <h2 className="flex items-center gap-2 text-base font-medium">
            <Ruler
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
            {messages.settings}
          </h2>
        </CardHeader>
        <ToolPanelCardContent className="gap-4">
          {bases.map(({ key, hint, error }) => (
            <div key={key} className="grid gap-1.5">
              <label className="grid min-w-0 gap-1.5 text-sm font-medium">
                {messages[key]}
                <Input
                  dir="ltr"
                  type="number"
                  min={0}
                  step="any"
                  value={fontSizes[key]}
                  aria-describedby={`${hintId}-${key}`}
                  aria-invalid={sizes[key] === undefined}
                  onChange={(event) => {
                    const value = event.currentTarget.value
                    setFontSizes((sizes) => ({ ...sizes, [key]: value }))
                  }}
                />
              </label>
              <p
                id={`${hintId}-${key}`}
                className="text-sm text-muted-foreground"
              >
                {messages[hint]}
              </p>
              {sizes[key] === undefined && (
                <p role="status" className="text-sm text-destructive">
                  {messages[error]}
                </p>
              )}
            </div>
          ))}
        </ToolPanelCardContent>
      </ToolPanelCard>
    </div>
  )
}
