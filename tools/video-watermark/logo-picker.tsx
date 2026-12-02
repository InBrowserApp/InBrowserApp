import { useRef } from "react"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { ImageUp } from "@workspace/ui/icons"
import type messages from "./messages/en.json"

export function LogoPicker({
  name,
  status,
  disabled,
  onFile,
  messages: m,
}: {
  name?: string
  status?: "loading" | "error"
  disabled: boolean
  onFile: (file: File) => void
  messages: typeof messages
}) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <div className="grid min-w-0 gap-2 lg:col-start-2 lg:row-start-1">
      <p className="text-sm leading-none font-medium">{m.logo}</p>
      <input
        ref={input}
        type="file"
        accept="image/png,image/jpeg,image/webp,.png,.jpeg,.jpg,.webp"
        className="hidden"
        onChange={(event) => {
          const file = event.currentTarget.files?.[0]
          if (file) onFile(file)
          event.currentTarget.value = ""
        }}
      />
      <Button
        type="button"
        variant="outline"
        className="min-h-11 w-full whitespace-normal"
        disabled={disabled}
        onClick={() => input.current?.click()}
      >
        <ImageUp data-icon="inline-start" aria-hidden="true" />
        {name ? m.changeLogo : m.chooseLogo}
      </Button>
      {name && (
        <p className="truncate text-sm text-muted-foreground" title={name}>
          <bdi>{name}</bdi>
        </p>
      )}
      {status === "loading" && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.logoLoading}
        </p>
      )}
      {status === "error" && (
        <Alert variant="destructive" className="text-start">
          <AlertDescription>{m.logoError}</AlertDescription>
        </Alert>
      )}
    </div>
  )
}
