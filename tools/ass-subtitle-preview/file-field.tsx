import { useRef } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Folder } from "@workspace/ui/icons"

export function FileField({
  label,
  open,
  replace,
  accept,
  file,
  onFile,
}: {
  label: string
  open: string
  replace: string
  accept: string
  file: File | null
  onFile: (file: File) => void
}) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-2 rounded-md border px-2.5 py-2">
      <div className="min-w-0 flex-1">
        <div className="text-xs text-muted-foreground">{label}</div>
        {file && (
          <bdi title={file.name} className="block truncate text-sm">
            {file.name}
          </bdi>
        )}
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => input.current?.click()}
      >
        <Folder data-icon="inline-start" aria-hidden="true" />
        {file ? replace : open}
      </Button>
      <input
        ref={input}
        type="file"
        aria-label={label}
        accept={accept}
        hidden
        onChange={(event) => {
          const file = event.target.files?.[0]
          if (file) onFile(file)
          event.target.value = ""
        }}
      />
    </div>
  )
}
