import { useEffect, useRef, useState } from "react"

import type { PDFDocumentLoadingTask, PDFDocumentProxy } from "pdfjs-dist"

type Source = {
  id: number
  file: File
  document: PDFDocumentProxy
  task: PDFDocumentLoadingTask
}

function release(task?: PDFDocumentLoadingTask) {
  void task?.destroy().catch(() => {})
}

export function usePdf(file: File | null) {
  const [source, setSource] = useState<Source>()
  const [failed, setFailed] = useState<File>()
  const current = useRef<Source>(null)
  useEffect(() => () => release(current.current?.task), [])

  useEffect(() => {
    if (!file) return
    let active = true
    let loadingTask: PDFDocumentLoadingTask | undefined
    function discard() {
      release(loadingTask)
      loadingTask = undefined
    }

    async function load(candidate: File) {
      try {
        const [{ openPdf }, buffer] = await Promise.all([
          import("./pdfjs"),
          candidate.arrayBuffer(),
        ])
        if (!active) return
        const task = openPdf(new Uint8Array(buffer))
        loadingTask = task
        const document = await task.promise
        if (!active) return
        const prior = current.current
        const ready = {
          id: (prior?.id ?? 0) + 1,
          file: candidate,
          document,
          task,
        }
        loadingTask = undefined
        current.current = ready
        setSource(ready)
        setFailed(undefined)
        release(prior?.task)
      } catch {
        discard()
        if (active) setFailed(candidate)
      }
    }

    void load(file)
    return () => {
      active = false
      discard()
    }
  }, [file])

  return {
    source,
    failed: failed === file ? failed : undefined,
    loading: Boolean(file && source?.file !== file && failed !== file),
  }
}
