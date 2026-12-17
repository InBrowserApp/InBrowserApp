import { useState, useEffect, useRef, useEffectEvent } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ImageIcon } from "@workspace/ui/icons"
import { openImage } from "./core/caption"
import Editor from "./editor"
import type english from "./messages/en.json"
export type Messages = typeof english
export type Photo = {
  source: Awaited<ReturnType<typeof openImage>>
  sample: boolean
  name: string
  id: number
}

export default function MemeGenerator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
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
      const source = await openImage(file)
      if (id !== sequence.current) {
        source.cleanup?.()
        return
      }
      setImage({ source, sample: !file, id, name: file?.name ?? m.sampleName })
      setStatus(null)
    } catch {
      if (id === sequence.current) setStatus("failed")
    }
  }
  const paste = useEffectEvent((e: ClipboardEvent) => {
    const file = e.clipboardData?.files[0]
    if (
      file?.type.startsWith("image/") &&
      !(
        e.target instanceof HTMLInputElement ||
        (e.target instanceof HTMLTextAreaElement &&
          e.clipboardData?.types.includes("text/plain"))
      )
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
      <fieldset className="min-w-0" disabled={!ready}>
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
      </fieldset>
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
