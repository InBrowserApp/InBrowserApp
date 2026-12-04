import { useEffect, useState, type RefObject } from "react"
import type { Reader, ReaderState } from "@workspace/pdf-reader"
import type { PreviewError } from "./illustrator-preview"

type Preview =
  | { status: "loading" | PreviewError }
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

export function usePreview(
  file: File | null,
  container: RefObject<HTMLDivElement | null>
) {
  const [result, setResult] = useState<(Preview & { source: File }) | null>(
    null
  )
  const [state, setState] = useState(initial)

  useEffect(() => {
    setResult(null)
    setState(initial)
    const element = container.current
    if (!file || !element) return

    const controller = new AbortController()
    const { signal } = controller
    const update = (value: Preview) => {
      if (!signal.aborted) setResult({ ...value, source: file })
    }
    const fail = (status: PreviewError) => {
      update({ status })
      controller.abort()
    }

    if (!/\.ai$/i.test(file.name) || !file.size) {
      fail("invalid")
      return
    }

    update({ status: "loading" })
    void import("./illustrator-preview")
      .then(({ openIllustratorPreview }) =>
        openIllustratorPreview(
          file,
          {
            container: element,
            signal,
            onChange: (change) => {
              if (!signal.aborted)
                setState((current) => ({ ...current, ...change }))
            },
          },
          fail
        )
      )
      .then((reader) => {
        if (reader) update({ status: "ready", reader })
      })
      .catch(() => fail("invalid"))

    return () => controller.abort()
  }, [file, container])

  return { preview: result?.source === file ? result : null, state }
}
