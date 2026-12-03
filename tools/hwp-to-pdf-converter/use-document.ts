import { useEffect, useState } from "react"
import type { RefObject } from "react"
import type { Reader, ReaderState } from "@workspace/pdf-reader"
import type { Result } from "./core/convert"
import {
  conversionError,
  conversionStatus,
  isDocument,
} from "./conversion-copy"
import type { Messages } from "./types"

const initial: ReaderState = {
  page: 1,
  total: 0,
  zoom: 100,
  current: 0,
  matches: 0,
  searching: false,
  query: "",
}

export function useDocument(
  file: File | null,
  container: RefObject<HTMLDivElement | null>,
  m: Messages
) {
  const [output, setOutput] = useState<
    (Result & { source: File; reader: Reader }) | null
  >(null)
  const [state, setState] = useState(initial)
  const [status, setStatus] = useState("")
  const [error, setError] = useState("")
  useEffect(() => {
    setOutput(null)
    setState(initial)
    setError("")
    setStatus("")
    if (!file || !container.current) return
    if (!isDocument(file)) {
      setError(m.invalid)
      return
    }
    const controller = new AbortController()
    const { signal } = controller
    const element = container.current
    let phase: "engine" | "conversion" | "preview" = "engine"
    const fail = (message: string) => {
      if (signal.aborted) return
      setOutput(null)
      setError(message)
      setStatus("")
      controller.abort()
    }
    setStatus(m.reading)
    void import("./core/convert")
      .then(async ({ convert }) => {
        signal.throwIfAborted()
        phase = "conversion"
        const result = await convert(file, signal, (progress) => {
          if (signal.aborted) return
          setStatus(conversionStatus(progress, m))
        })
        signal.throwIfAborted()
        phase = "preview"
        setStatus(m.loading)
        const { openReader } = await import("@workspace/pdf-reader")
        signal.throwIfAborted()
        const reader = await openReader({
          file: result.pdf,
          container: element,
          signal,
          onChange: (update) => {
            if (!signal.aborted) setState((value) => ({ ...value, ...update }))
          },
          onPassword: () => fail(m.failed),
          onError: () => fail(m.failed),
        })
        if (signal.aborted) {
          reader.dispose()
          return
        }
        reader.zoom("page-fit")
        setOutput({ source: file, ...result, reader })
        setStatus("")
      })
      .catch((reason: unknown) => {
        if (phase === "engine") return fail(m.engineUnavailable)
        if (phase === "preview") return fail(m.failed)
        fail(conversionError(reason, m))
      })
    return () => controller.abort()
  }, [file, container, m])
  return {
    state,
    status,
    error,
    output: output?.source === file && !error && !status ? output : null,
  }
}
