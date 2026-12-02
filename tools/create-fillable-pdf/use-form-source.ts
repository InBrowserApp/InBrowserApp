import { useEffect, useRef, useState } from "react"
import type { readFormSource, showPage } from "./pdf"

type Source = Awaited<ReturnType<typeof readFormSource>>
type Preview = Awaited<ReturnType<typeof showPage>>

export function useFormSource(page: number) {
  const [source, setSource] = useState<Source>()
  const [opening, setOpening] = useState(false)
  const [openError, setOpenError] = useState(false)
  const [rendered, setRendered] = useState<{
    page: number
    preview: Preview | null
  }>()
  const current = useRef<AbortController | null>(null)
  const pending = useRef<AbortController | null>(null)
  const preview = rendered?.page === page ? rendered.preview : undefined

  useEffect(
    () => () => {
      pending.current?.abort()
      current.current?.abort()
    },
    []
  )

  useEffect(() => {
    if (!source) return
    const { pdf } = source
    const request = new AbortController()
    async function render() {
      try {
        const { showPage } = await import("./pdf")
        const preview = await showPage(pdf, page, request.signal)
        if (!request.signal.aborted) setRendered({ page, preview })
      } catch {
        if (!request.signal.aborted) setRendered({ page, preview: null })
      }
    }
    void render()
    return () => request.abort()
  }, [source, page])

  async function open(file: File, resetDraft: () => void) {
    pending.current?.abort()
    const request = new AbortController()
    pending.current = request
    setOpening(true)
    setOpenError(false)
    try {
      const { readFormSource } = await import("./pdf")
      const next = await readFormSource(file, request.signal)
      if (request.signal.aborted) return
      current.current?.abort()
      current.current = request
      resetDraft()
      setRendered(undefined)
      setSource(next)
    } catch {
      if (!request.signal.aborted) {
        request.abort()
        setOpenError(true)
      }
    } finally {
      if (pending.current === request) {
        pending.current = null
        setOpening(false)
      }
    }
  }

  return { source, preview, opening, openError, open, current }
}
