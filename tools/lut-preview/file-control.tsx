import { useId, useRef } from "react"
import type { ReactNode } from "react"

import { Button } from "@workspace/ui/components/ui/button"

export function FileControl({
  label,
  action,
  formats,
  name,
  accept,
  error,
  icon,
  ready,
  onFile,
}: {
  label: string
  action: string
  formats: string
  name?: string
  accept: string
  error: string
  icon: ReactNode
  ready: boolean
  onFile: (file: File) => void
}) {
  const id = useId()
  const picker = useRef<HTMLInputElement>(null)

  return (
    <section
      aria-labelledby={id}
      className="grid min-w-0 gap-2 rounded-lg border bg-card p-3"
      onDragOver={(event) => {
        if (!ready || !event.dataTransfer.types.includes("Files")) return
        event.preventDefault()
        event.dataTransfer.dropEffect = "copy"
      }}
      onDrop={(event) => {
        event.preventDefault()
        const file = event.dataTransfer.files[0]
        if (ready && file) onFile(file)
      }}
    >
      <h2 id={id} className="text-sm font-semibold">
        {label}
      </h2>
      <input
        ref={picker}
        type="file"
        accept={accept}
        aria-label={action}
        hidden
        onChange={(event) => {
          const file = event.currentTarget.files?.[0]
          event.currentTarget.value = ""
          if (file) onFile(file)
        }}
      />
      <Button
        type="button"
        variant="outline"
        disabled={!ready}
        className="h-auto min-h-10 w-full whitespace-normal"
        onClick={() => picker.current?.click()}
      >
        {icon}
        {action}
      </Button>
      <div className="min-w-0">
        {name ? (
          <bdi
            title={name}
            className="block truncate text-xs text-muted-foreground"
          >
            {name}
          </bdi>
        ) : (
          <p className="text-xs text-muted-foreground">{formats}</p>
        )}
        <div role="status">
          {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
        </div>
      </div>
    </section>
  )
}
