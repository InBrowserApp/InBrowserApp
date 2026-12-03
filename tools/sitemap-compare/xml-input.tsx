import { useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { FieldLabel } from "@workspace/ui/components/ui/field"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { FileText } from "@workspace/ui/icons"
import type { Messages } from "./messages"

type Props = {
  label: string
  xml: string
  error?: string
  messages: Messages
  onChange: (value: string) => void
}

export function XmlInput({ label, xml, error, messages: m, onChange }: Props) {
  const id = useId()
  const file = useRef<HTMLInputElement>(null)
  const revision = useRef(0)
  const [readError, setReadError] = useState(false)
  const message = readError ? m.readError : error

  async function read(selected: File) {
    const current = ++revision.current
    setReadError(false)
    try {
      const text = await selected.text()
      if (current === revision.current) onChange(text)
    } catch {
      if (current === revision.current) setReadError(true)
    }
  }

  return (
    <fieldset
      aria-labelledby={`${id}-label`}
      className="flex min-w-0 flex-col gap-2"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <FieldLabel id={`${id}-label`} htmlFor={id} className="font-semibold">
          {label}
        </FieldLabel>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="min-h-10"
          onClick={() => file.current?.click()}
        >
          <FileText data-icon="inline-start" aria-hidden="true" />
          {m.openFile}
        </Button>
        <input
          ref={file}
          type="file"
          accept=".xml,text/xml,application/xml"
          hidden
          onChange={(event) => {
            const selected = event.currentTarget.files?.[0]
            event.currentTarget.value = ""
            if (selected) void read(selected)
          }}
        />
      </div>
      <Textarea
        id={id}
        dir="ltr"
        className="min-h-36 resize-y font-mono text-sm sm:min-h-52"
        placeholder={m.paste}
        spellCheck={false}
        value={xml}
        aria-invalid={Boolean(error)}
        aria-describedby={message ? `${id}-error` : undefined}
        onChange={(event) => {
          revision.current += 1
          setReadError(false)
          onChange(event.currentTarget.value)
        }}
      />
      {message && (
        <p id={`${id}-error`} role="alert" className="text-sm text-destructive">
          {message}
        </p>
      )}
    </fieldset>
  )
}
