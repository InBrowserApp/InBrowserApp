import { useId } from "react"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { FieldLabel } from "@workspace/ui/components/ui/field"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import type { Messages } from "./messages"

export function SchemaInput({
  label,
  source,
  error,
  reading,
  messages: m,
  onChange,
  onReadingChange,
  onError,
}: {
  label: string
  source: string
  error?: string
  reading: boolean
  messages: Messages
  onChange: (value: string) => void
  onReadingChange: (value: boolean) => void
  onError: () => void
}) {
  const id = useId()
  const file = useTextFileImport()
  return (
    <fieldset
      aria-labelledby={`${id}-label`}
      aria-busy={reading}
      className="flex min-w-0 flex-col gap-2"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <FieldLabel id={`${id}-label`} htmlFor={id} className="font-semibold">
          {label}
        </FieldLabel>
        <ToolOpenTextFile
          accept=".json,application/json"
          label={m.openFile}
          size="sm"
          onFile={(selected) => {
            onReadingChange(true)
            void file.read(
              selected,
              (value) => {
                onReadingChange(false)
                onChange(value)
              },
              () => {
                onReadingChange(false)
                onError()
              }
            )
          }}
        />
      </div>
      <Textarea
        id={id}
        dir="ltr"
        className="field-sizing-fixed min-h-40 resize-y font-mono text-sm sm:min-h-56"
        placeholder={m.paste}
        spellCheck={false}
        value={source}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => {
          file.cancel()
          if (reading) onReadingChange(false)
          onChange(event.currentTarget.value)
        }}
      />
      {error && (
        <p role="alert" id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </fieldset>
  )
}
