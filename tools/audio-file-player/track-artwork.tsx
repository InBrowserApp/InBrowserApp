import { useEffect, useState } from "react"
import { AudioLines } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { readTrackMetadata } from "./metadata"

export function TrackArtwork({ file }: { file: File | undefined }) {
  const [cover, setCover] = useState<Blob | null>(null)
  const url = useObjectUrl(cover)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!file) return
    const controller = new AbortController()
    const { signal } = controller
    void readTrackMetadata(file, signal, true).then((tags) => {
      if (!signal.aborted) setCover(tags?.cover ?? null)
    })
    return () => controller.abort()
  }, [file])

  return (
    <div className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-muted">
      {url && !failed ? (
        <img
          src={url}
          alt=""
          width={48}
          height={48}
          className="size-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <AudioLines
          aria-hidden="true"
          className="size-6 text-muted-foreground"
        />
      )}
    </div>
  )
}
