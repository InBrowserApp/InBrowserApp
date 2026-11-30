import { useId, useMemo, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { FileText } from "@workspace/ui/icons"
import { defaultOptions, formatText } from "./core/format-text"
import type { Messages } from "./types"

const sample =
  "支持API v2和3种格式 ， 可立即预览 。\n\n查看[中文API指南](docs/中文API.md)，或运行 `npm run build`。"

export default function ChineseTextFormatter({
  messages,
}: Readonly<{ messages: Messages }>) {
  const id = useId()
  const sourceField = useRef<HTMLTextAreaElement>(null)
  const [source, setSource] = useState("")
  const [options, setOptions] = useState(defaultOptions)
  const output = useMemo(() => formatText(source, options), [source, options])
  const controls = [
    ["mixedSpacing", messages.mixedSpacing],
    ["punctuationSpacing", messages.punctuationSpacing],
  ] as const

  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader className="flex min-h-7 flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <CardTitle>
            <label htmlFor={`${id}-source`}>{messages.input}</label>
          </CardTitle>
          {!source && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setSource(sample)
                sourceField.current?.focus()
              }}
            >
              <FileText data-icon="inline-start" aria-hidden="true" />
              {messages.example}
            </Button>
          )}
        </CardHeader>
        <CardContent className="grid gap-3">
          <Textarea
            id={`${id}-source`}
            ref={sourceField}
            dir="ltr"
            rows={7}
            spellCheck={false}
            className="max-h-96 min-h-40 resize-y"
            placeholder={messages.inputPlaceholder}
            value={source}
            onChange={(event) => setSource(event.target.value)}
          />
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {controls.map(([option, label]) => (
              <label key={option} className="flex items-start gap-2">
                <Checkbox
                  className="mt-0.5"
                  checked={options[option]}
                  onCheckedChange={(checked) =>
                    setOptions({ ...options, [option]: checked === true })
                  }
                />
                {label}
              </label>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex min-h-7 flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <CardTitle>
            <label htmlFor={`${id}-result`}>{messages.output}</label>
          </CardTitle>
          <ToolCopyButton
            variant="default"
            value={output}
            copyLabel={messages.copy}
            copiedLabel={messages.copied}
            failedLabel={messages.copyFailed}
          />
        </CardHeader>
        <CardContent>
          <Textarea
            id={`${id}-result`}
            dir="ltr"
            rows={7}
            readOnly
            spellCheck={false}
            className="max-h-96 min-h-40 resize-y"
            placeholder={messages.outputPlaceholder}
            value={output}
          />
        </CardContent>
      </Card>
    </div>
  )
}
