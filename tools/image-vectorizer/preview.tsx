import { Button } from "@workspace/ui/components/ui/button"
import { FilePenLine } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { cn } from "@workspace/ui/lib/utils"
import type { Messages } from "./messages"

const CHECKERBOARD =
  "bg-[#f7f7f7] bg-[conic-gradient(#e7e7e7_25%,transparent_0_50%,#e7e7e7_0_75%,transparent_0)] bg-size-[20px_20px]"

function Preview({
  label,
  url,
  className,
  hideMobileLabel,
}: {
  label: string
  url: string | null
  className?: string
  hideMobileLabel?: boolean
}) {
  return (
    <figure className={cn("min-w-0", className)}>
      <figcaption
        className={cn(
          "mb-2 text-sm font-medium",
          hideMobileLabel && "hidden sm:block"
        )}
      >
        {label}
      </figcaption>
      <div
        className={cn(
          "flex h-60 items-center justify-center overflow-hidden rounded-md border p-3 sm:h-80",
          CHECKERBOARD
        )}
      >
        {url ? (
          <img src={url} alt={label} className="h-full w-full object-contain" />
        ) : (
          <FilePenLine
            className="size-6 text-muted-foreground"
            aria-hidden="true"
          />
        )}
      </div>
    </figure>
  )
}

export function Comparison({
  file,
  output,
  mobilePreview,
  onMobilePreview,
  messages: m,
}: {
  file: File
  output: Blob | null
  mobilePreview: "original" | "result"
  onMobilePreview: (preview: "original" | "result") => void
  messages: Messages
}) {
  const original = useObjectUrl(file)
  const resultUrl = useObjectUrl(output)
  const result = output ? resultUrl : null
  return (
    <>
      {result && (
        <div className="grid grid-cols-2 gap-2 sm:hidden">
          {(["original", "result"] as const).map((preview) => (
            <Button
              key={preview}
              type="button"
              variant={mobilePreview === preview ? "secondary" : "outline"}
              className="h-auto min-h-11 whitespace-normal"
              aria-pressed={mobilePreview === preview}
              onClick={() => onMobilePreview(preview)}
            >
              {m[preview]}
            </Button>
          ))}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <Preview
          url={original}
          label={m.original}
          className={
            result && mobilePreview === "result" ? "hidden sm:block" : undefined
          }
          hideMobileLabel={Boolean(result)}
        />
        <Preview
          url={result}
          label={m.result}
          className={
            result && mobilePreview === "result" ? undefined : "hidden sm:block"
          }
          hideMobileLabel={Boolean(result)}
        />
      </div>
    </>
  )
}
