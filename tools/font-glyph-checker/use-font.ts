import { useEffect, useRef, useState } from "react"
import { readUnicodeCoverage } from "@workspace/font-data"
import type { FontResponse } from "./workers/font.worker"

export function useFont() {
  const active = useRef<Worker | undefined>(undefined)
  const [font, setFont] = useState<{
    name: string
    hasCharacter: (point: number) => boolean
  }>()
  const [loading, setLoading] = useState(false)
  const [invalid, setInvalid] = useState(false)

  useEffect(() => () => active.current?.terminate(), [])

  function open(file: File) {
    active.current?.terminate()
    setLoading(true)
    setInvalid(false)

    function finish(result: FontResponse) {
      active.current?.terminate()
      active.current = undefined
      setLoading(false)
      if ("error" in result) {
        setInvalid(true)
        return
      }
      try {
        const hasCharacter = readUnicodeCoverage(new DataView(result.cmap))
        setFont({ name: file.name, hasCharacter })
      } catch {
        setInvalid(true)
      }
    }

    try {
      const worker = new Worker(
        new URL("./workers/font.worker.ts", import.meta.url),
        { type: "module" }
      )
      active.current = worker
      worker.onmessage = ({ data }: MessageEvent<FontResponse>) => {
        if (active.current === worker) finish(data)
      }
      worker.onerror = () => {
        if (active.current === worker) finish({ error: true })
      }
      worker.postMessage(file)
    } catch {
      finish({ error: true })
    }
  }

  return { font, loading, invalid, open }
}
