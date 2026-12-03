import { useEffect, useState, type RefObject } from "react"
import type { Reader, ReaderState } from "@workspace/pdf-reader"

type Preview =
  | { status: "loading" | "converting" | "failed" | "engineUnavailable" }
  | { status: "ready"; reader: Reader }

const initial: ReaderState = {
  page: 1,
  total: 0,
  zoom: 100,
  current: 0,
  matches: 0,
  searching: false,
  query: "",
}

export function usePresentation(
  file: File | null,
  container: RefObject<HTMLDivElement | null>
) {
  const [preview, setPreview] = useState<(Preview & { source: File }) | null>(
    null
  )
  const [state, setState] = useState(initial)

  useEffect(() => {
    setPreview(null)
    setState(initial)
    const element = container.current
    if (!file || !element) return

    const controller = new AbortController()
    const { signal } = controller
    const update = (value: Preview) => {
      if (!signal.aborted) setPreview({ ...value, source: file })
    }
    const fail = (status: "failed" | "engineUnavailable") => {
      update({ status })
      controller.abort()
    }

    const load = async () => {
      if (!/\.odp$/i.test(file.name) || !file.size) {
        fail("failed")
        return
      }
      update({ status: "loading" })
      try {
        const { renderOdp } =
          await import("@workspace/libreoffice/convert-editable")
        const bytes = await renderOdp(file, signal, (stage) => {
          update({
            status: stage === "engineLoading" ? "loading" : "converting",
          })
        })
        signal.throwIfAborted()
        const { openReader } = await import("@workspace/pdf-reader")
        signal.throwIfAborted()
        const reader = await openReader({
          file: new Blob([bytes], { type: "application/pdf" }),
          container: element,
          signal,
          onChange: (change) => {
            if (!signal.aborted)
              setState((current) => ({ ...current, ...change }))
          },
          onError: () => fail("failed"),
          onPassword: () => fail("failed"),
        })
        signal.throwIfAborted()
        reader.zoom("page-fit")
        update({ status: "ready", reader })
      } catch (error) {
        fail(
          error instanceof Error &&
            "code" in error &&
            error.code === "engineUnavailable"
            ? "engineUnavailable"
            : "failed"
        )
      }
    }

    void load()
    return () => controller.abort()
  }, [file, container])

  return { preview: file && preview?.source === file ? preview : null, state }
}
