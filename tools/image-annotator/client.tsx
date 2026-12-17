import { useState, useEffect, useRef, useEffectEvent } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ImageIcon } from "@workspace/ui/icons"
import { openImage } from "./core/draw"
import Editor from "./editor"
import type english from "./messages/en.json"
export type Messages = typeof english
export type Photo = Awaited<ReturnType<typeof openImage>> & {
  name: string
  id: number
}

export default function ImageAnnotator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const sequence = useRef(0)
  const [image, setImage] = useState<Photo | null>(null)
  const [status, setStatus] = useState<"loading" | "failed" | null>(null)
  useEffect(
    () => () => {
      sequence.current++
    },
    []
  )
  useEffect(() => () => image?.source.cleanup?.(), [image])
  async function open(file?: File) {
    const id = ++sequence.current
    setStatus("loading")
    try {
      const photo = await openImage(file)
      if (id !== sequence.current) {
        photo.source.cleanup?.()
        return
      }
      setImage({ ...photo, id, name: file?.name ?? m.sampleName })
      setStatus(null)
    } catch {
      if (id === sequence.current) setStatus("failed")
    }
  }
  const paste = useEffectEvent((e: ClipboardEvent) => {
    const file = e.clipboardData?.files[0]
    if (
      file?.type.startsWith("image/") &&
      !(e.target instanceof HTMLInputElement)
    ) {
      e.preventDefault()
      void open(file)
    }
  })
  useEffect(() => {
    const onPaste = (event: ClipboardEvent) => paste(event)
    document.addEventListener("paste", onPaste)
    return () => document.removeEventListener("paste", onPaste)
  }, [])
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <FileDropPicker
        name={image?.name ?? ""}
        compactName
        labels={m}
        icon={ImageIcon}
        accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp"
        formats="PNG · JPEG · WebP"
        onFile={open}
        example={{ label: m.example, onClick: () => open() }}
      />
      {status && (
        <p
          role={status === "failed" ? "alert" : "status"}
          className={
            status === "failed" ? "text-sm text-destructive" : "text-sm"
          }
        >
          {m[status]}
        </p>
      )}
      {image && <Editor key={image.id} image={image} lang={lang} m={m} />}
    </div>
  )
}
