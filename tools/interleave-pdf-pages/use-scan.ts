import { useEffect, useState } from "react"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { openEditablePdf } from "@workspace/pdf-reader/editing"
export function useScan() {
  const [file, setFile] = useState<File>()
  const [pdf, setPdf] = useState<PDFDocumentProxy>()
  const [status, setStatus] = useState<"reading" | "invalid" | "large">()
  const [reverse, setReverse] = useState(false)
  useEffect(() => {
    if (!file) return
    if (file.size > 40 * 1024 * 1024) {
      setStatus("large")
      return
    }
    const controller = new AbortController()
    const { signal } = controller
    void openEditablePdf(file, signal)
      .then((doc) => {
        if (signal.aborted) return
        if (doc.numPages > 250) {
          controller.abort()
          setStatus("large")
          return
        }
        setPdf(doc)
        setStatus(undefined)
      })
      .catch(() => {
        if (!signal.aborted) setStatus("invalid")
      })
    return () => controller.abort()
  }, [file])
  function select(input?: File) {
    setPdf(undefined)
    setStatus(input ? "reading" : undefined)
    setReverse(false)
    setFile(input)
  }
  return {
    file,
    pdf,
    status,
    select,
    reverse,
    setReverse,
    count: pdf?.numPages ?? 0,
  }
}
