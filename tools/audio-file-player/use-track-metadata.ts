import { useEffect, useRef, useState } from "react"
import { readTrackMetadata } from "./metadata"
import type { TrackMetadata } from "./metadata"

type FileTrack = { file: File }

export function useTrackMetadata(tracks: FileTrack[]) {
  const cache = useRef(new WeakMap<File, TrackMetadata | null>())
  const [metadata, setMetadata] = useState<ReadonlyMap<File, TrackMetadata>>(
    () => new Map()
  )

  useEffect(() => {
    const loaded = new Map<File, TrackMetadata>()
    for (const { file } of tracks) {
      const tags = cache.current.get(file)
      if (tags) loaded.set(file, tags)
    }
    setMetadata(loaded)

    const controller = new AbortController()
    const { signal } = controller
    async function readQueue() {
      for (const { file } of tracks) {
        if (signal.aborted) return
        if (cache.current.has(file)) continue
        const tags = await readTrackMetadata(file, signal)
        if (signal.aborted) return
        cache.current.set(file, tags)
        if (tags) {
          setMetadata((current) => new Map(current).set(file, tags))
        }
      }
    }
    void readQueue()
    return () => controller.abort()
  }, [tracks])

  return metadata
}
