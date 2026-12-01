import { useId } from "react"

import { ToolOpenTextFile } from "@workspace/ui/components/tool/tool-open-text-file"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { CardHeader } from "@workspace/ui/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@workspace/ui/components/ui/field"
import { Textarea } from "@workspace/ui/components/ui/textarea"

import type { Messages } from "../messages"

export function SpecEditor({
  label,
  value,
  fileName,
  error,
  messages,
  onChange,
  onFile,
}: {
  label: string
  value: string
  fileName?: string
  error?: string
  messages: Messages
  onChange: (value: string) => void
  onFile: (file: File) => void
}) {
  const id = useId()
  const labelId = useId()
  const hintId = useId()
  const errorId = useId()

  return (
    <ToolPanelCard className="min-w-0" role="group" aria-labelledby={labelId}>
      <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
        <div className="min-w-0 space-y-1">
          <FieldLabel id={labelId} htmlFor={id}>
            {label}
          </FieldLabel>
          {fileName && (
            <p className="text-xs wrap-anywhere text-muted-foreground">
              <bdi>{fileName}</bdi>
            </p>
          )}
        </div>
        <ToolOpenTextFile
          label={messages.openFile}
          accept=".json,.yaml,.yml,.txt"
          size="sm"
          onFile={onFile}
        />
      </CardHeader>
      <ToolPanelCardContent>
        <Field data-invalid={Boolean(error) || undefined}>
          <Textarea
            id={id}
            dir="ltr"
            spellCheck={false}
            autoCapitalize="off"
            value={value}
            placeholder="openapi: 3.1.0"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${hintId} ${errorId}` : hintId}
            className="[field-sizing:fixed] h-48 resize-y font-mono"
            onChange={(event) => onChange(event.target.value)}
          />
          <FieldDescription id={hintId}>{messages.sourceHint}</FieldDescription>
          <FieldError id={errorId}>{error}</FieldError>
        </Field>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
