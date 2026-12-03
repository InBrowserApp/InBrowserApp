import { useEffect, useRef, useState } from "react"
import { readPreferredUnicodeCoverage } from "@workspace/font-data"
import type { FontResponse } from "./workers/font.worker"

export function useFont() {
  const active = useRef<Worker | undefined>(undefined)
  const [font, setFont] = useState<{
    name: string
    hasCharacter: (point: number) => boolean
  }>()
  const [status, setStatus] = useState<"idle" | "reading" | "invalid">("idle")

  useEffect(() => () => active.current?.terminate(), [])

  function open(file: File) {
    active.current?.terminate()
    setStatus("reading")

    function finish(result: FontResponse) {
      active.current?.terminate()
      active.current = undefined
      if ("error" in result) {
        setStatus("invalid")
        return
      }
      try {
        const hasCharacter = readPreferredUnicodeCoverage(
          new DataView(result.cmap),
          result.glyphCount
        )
        setFont({ name: file.name, hasCharacter })
        setStatus("idle")
      } catch {
        setStatus("invalid")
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

  return {
    font,
    loading: status === "reading",
    invalid: status === "invalid",
    open,
  }
}
