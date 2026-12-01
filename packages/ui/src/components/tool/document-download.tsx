import { useEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import type { ComponentProps } from "react"

export function DocumentDownload({
  file,
  filename,
  label,
  focusOnReady,
  variant,
  accessibleLabel,
}: {
  file: Blob
  filename: string
  label: string
  focusOnReady?: boolean
  variant?: ComponentProps<typeof Button>["variant"]
  accessibleLabel?: string
}) {
  const link = useRef<HTMLAnchorElement>(null)
  const [resource, setResource] = useState<{ file: Blob; url: string } | null>(
    null
  )
  useEffect(() => {
    const url = URL.createObjectURL(file)
    setResource({ file, url })
    return () => URL.revokeObjectURL(url)
  }, [file])
  useEffect(() => {
    if (
      focusOnReady &&
      resource?.file === file &&
      document.activeElement === document.body
    ) {
      link.current?.focus({ preventScroll: true })
    }
  }, [file, focusOnReady, resource])
  if (resource?.file !== file) return null
  return (
    <Button asChild variant={variant}>
      <a
        ref={link}
        href={resource.url}
        download={filename}
        aria-label={accessibleLabel}
        data-astro-prefetch="false"
      >
        <Download data-icon="inline-start" aria-hidden="true" />
        {label}
      </a>
    </Button>
  )
}
