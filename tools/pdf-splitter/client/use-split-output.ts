import { useState } from "react"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { getOutputBaseName, type SplitPdfInput } from "../core/pdf-document"
import type { SplitResult } from "../components/results-card"
import type { Request, Reply } from "../workers/split-pdf.worker"
import { toPdfErrorMessage } from "./errors"
import type { PdfSplitterMessages } from "./types"

export function useSplitOutput(messages: PdfSplitterMessages) {
  const task = useWorkerTask<Request, Reply>(
    () =>
      new Worker(new URL("../workers/split-pdf.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  const [result, setResult] = useState<SplitResult | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState("")

  function reset() {
    task.cancel()
    setResult(null)
    setIsGenerating(false)
    setError("")
  }

  function generate(
    file: File,
    options: Omit<SplitPdfInput, "sourceBytes" | "outputBaseName">
  ) {
    setIsGenerating(true)
    setResult(null)
    setError("")
    const outputBaseName = getOutputBaseName(file.name, options.outputMode)
    function finish(response: Reply) {
      setIsGenerating(false)
      if (typeof response === "string")
        setError(toPdfErrorMessage(response, messages))
      else setResult(response)
    }
    task.run({ file, ...options, outputBaseName }, finish, () =>
      finish(window.Worker ? "split-failed" : "worker-not-supported")
    )
  }
  return { result, error, isGenerating, reset, generate }
}
