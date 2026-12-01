import { useId, useRef, useState } from "react"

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
import { ChevronDown, EyeOff, FileText, Trash2 } from "@workspace/ui/icons"

import {
  informationTypes,
  redactText,
  type InformationType,
} from "./core/redact"
import type { RedactorMessages } from "./messages"

const editorClass = "min-h-44 max-h-[44vh] resize-y font-mono"
const editingOptions = {
  autoCapitalize: "off",
  autoComplete: "off",
  autoCorrect: "off",
  spellCheck: false,
  dir: "auto",
} as const

export default function TextRedactor({
  lang,
  messages,
}: Readonly<{ lang: string; messages: RedactorMessages }>) {
  const id = useId()
  const editor = useRef<HTMLTextAreaElement>(null)
  const [source, setSource] = useState("")
  const [custom, setCustom] = useState("")
  const [types, setTypes] =
    useState<readonly InformationType[]>(informationTypes)
  const [result, setResult] = useState<ReturnType<typeof redactText>>()
  const canRedact =
    source.trim() !== "" && (types.length > 0 || custom.trim() !== "")

  function changeType(type: InformationType, checked: boolean) {
    setTypes((current) =>
      checked ? [...current, type] : current.filter((item) => item !== type)
    )
    setResult(undefined)
  }

  function redact() {
    setResult(
      redactText(source, types, custom, {
        email: messages.emailToken,
        phone: messages.phoneToken,
        ip: messages.ipToken,
        card: messages.cardToken,
        custom: messages.customToken,
      })
    )
  }

  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2">
      <Card className="min-w-0">
        <CardHeader className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle>
            <label htmlFor={`${id}-source`}>{messages.original}</label>
          </CardTitle>
          {source || custom ? (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              className="min-h-11 sm:min-h-0"
              onClick={() => {
                setSource("")
                setCustom("")
                setResult(undefined)
                editor.current?.focus()
              }}
            >
              <Trash2 data-icon="inline-start" />
              {messages.clear}
            </Button>
          ) : (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              className="min-h-11 sm:min-h-0"
              onClick={() => {
                setSource(messages.exampleText)
                editor.current?.focus()
              }}
            >
              <FileText data-icon="inline-start" />
              {messages.example}
            </Button>
          )}
        </CardHeader>
        <CardContent className="grid min-w-0 gap-4">
          <Textarea
            {...editingOptions}
            ref={editor}
            id={`${id}-source`}
            className={editorClass}
            placeholder={messages.paste}
            value={source}
            onChange={(event) => {
              setSource(event.currentTarget.value)
              setResult(undefined)
            }}
          />
          <fieldset className="min-w-0">
            <legend className="text-sm font-medium">{messages.detect}</legend>
            <div className="grid gap-x-3 min-[380px]:grid-cols-2">
              {informationTypes.map((type) => (
                <label
                  key={type}
                  className="flex min-h-11 min-w-0 cursor-pointer items-center gap-2 text-sm wrap-anywhere sm:min-h-8"
                >
                  <Checkbox
                    checked={types.includes(type)}
                    onCheckedChange={(checked) =>
                      changeType(type, checked === true)
                    }
                  />
                  {messages[type]}
                </label>
              ))}
            </div>
          </fieldset>
          <details className="group rounded-lg border px-3">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-md text-sm font-medium [&::-webkit-details-marker]:hidden">
              {messages.custom}
              <ChevronDown
                className="size-4 shrink-0 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="grid gap-2 pb-3">
              <Textarea
                {...editingOptions}
                aria-label={messages.custom}
                aria-describedby={`${id}-custom-help`}
                className="max-h-36 font-mono"
                value={custom}
                onChange={(event) => {
                  setCustom(event.currentTarget.value)
                  setResult(undefined)
                }}
              />
              <p
                id={`${id}-custom-help`}
                className="text-sm text-muted-foreground"
              >
                {messages.customHelp}
              </p>
            </div>
          </details>
          <Button
            type="button"
            className="min-h-11 w-full sm:min-h-0 sm:w-fit"
            disabled={!canRedact}
            onClick={redact}
          >
            <EyeOff data-icon="inline-start" />
            {messages.redact}
          </Button>
        </CardContent>
      </Card>
      <Card className="min-w-0">
        <CardHeader className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle>
            <label htmlFor={`${id}-result`}>{messages.output}</label>
          </CardTitle>
          <ToolCopyButton
            key={result ? "ready" : "empty"}
            value={result?.text ?? ""}
            copyLabel={messages.copy}
            copiedLabel={messages.copied}
            failedLabel={messages.copyFailed}
            className="min-h-11 sm:min-h-0"
          />
        </CardHeader>
        <CardContent className="grid min-w-0 gap-3">
          <Textarea
            {...editingOptions}
            id={`${id}-result`}
            className={editorClass}
            value={result?.text ?? ""}
            disabled={!result}
            readOnly
          />
          <p role="status" className="text-sm font-medium empty:absolute">
            {result &&
              (result.count
                ? messages.count.replace(
                    "{count}",
                    result.count.toLocaleString(lang)
                  )
                : messages.noMatches)}
          </p>
          {result && (
            <p className="text-sm text-muted-foreground">{messages.review}</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
