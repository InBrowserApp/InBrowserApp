import { useEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"

export function PasteImageButton({
  label,
  fallback,
  onImage,
}: {
  label: string
  fallback: string
  onImage: (file: File) => void
}) {
  const button = useRef<HTMLButtonElement>(null)
  const request = useRef(0)
  const [reading, setReading] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    function paste(event: ClipboardEvent) {
      if (
        event.defaultPrevented ||
        (event.target instanceof HTMLElement &&
          (event.target.isContentEditable ||
            event.target.closest("input, textarea")))
      ) {
        return
      }
      const image = Array.from(event.clipboardData?.files ?? []).find((file) =>
        file.type.startsWith("image/")
      )
      if (!image) return
      event.preventDefault()
      request.current++
      setReading(false)
      setFailed(false)
      onImage(image)
    }
    window.addEventListener("paste", paste)
    return () => window.removeEventListener("paste", paste)
  }, [onImage])

  async function readImage() {
    const id = ++request.current
    setReading(true)
    setFailed(false)
    try {
      const items = await navigator.clipboard.read()
      for (const item of items) {
        const type = item.types.find((value) => value.startsWith("image/"))
        if (!type) continue
        const blob = await item.getType(type)
        if (button.current && id === request.current) {
          const extension = type === "image/jpeg" ? "jpg" : type.slice(6)
          onImage(new File([blob], `screenshot.${extension}`, { type }))
        }
        return
      }
    } catch {
      // Keyboard paste can work without programmatic clipboard access.
    } finally {
      if (button.current && id === request.current) setReading(false)
    }
    if (button.current && id === request.current) setFailed(true)
  }

  return (
    <>
      <Button
        ref={button}
        type="button"
        variant="outline"
        disabled={reading}
        onClick={() => void readImage()}
      >
        {label}
      </Button>
      {failed ? (
        <p role="status" className="text-sm">
          {fallback}
        </p>
      ) : null}
    </>
  )
}
