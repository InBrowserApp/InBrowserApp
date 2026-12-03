import { useEffect, useRef, useState } from "react"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@workspace/ui/components/ui/alert"
import { TriangleAlert } from "@workspace/ui/icons"

import {
  DEFAULT_PNG_OPTIMIZER_OPTIONS,
  INVALID_PNG_FILE_ERROR,
  isSupportedPngFile,
  normalizePngOptimizerOptions,
} from "./core/png-optimizer"
import {
  WORKER_UNAVAILABLE_ERROR,
  optimizePngFile,
  terminatePngOptimizerWorker,
} from "./client/optimizer-worker"
import { BatchResults } from "./client/batch-results"
import { OptionsCard } from "./client/options-card"
import { ResultsCard } from "./client/results-card"
import { UploadCard } from "./client/upload-card"

import type { PngOptimizerOptions } from "./core/png-optimizer"
import type { Outcome, PngOptimizerMessages } from "./client/types"

type PngOptimizerClientProps = Readonly<{
  messages: PngOptimizerMessages
}>

function resolveErrorMessage(error: unknown, messages: PngOptimizerMessages) {
  if (!(error instanceof Error)) {
    return messages.optimizationFailedError
  }

  switch (error.message) {
    case INVALID_PNG_FILE_ERROR:
      return messages.invalidFileTypeError
    case WORKER_UNAVAILABLE_ERROR:
      return messages.workerUnavailableError
    default:
      return messages.optimizationFailedError
  }
}

function PngOptimizerClient({ messages }: PngOptimizerClientProps) {
  const active = useRef<AbortController | null>(null)
  const [files, setFiles] = useState<File[]>([])
  const [options, setOptions] = useState<PngOptimizerOptions>(
    DEFAULT_PNG_OPTIMIZER_OPTIONS
  )
  const [outcomes, setOutcomes] = useState<Outcome[]>([])
  const [selectionError, setSelectionError] = useState("")
  const [isOptimizing, setIsOptimizing] = useState(false)

  useEffect(
    () => () => {
      if (!active.current) return
      active.current.abort()
      active.current = null
      terminatePngOptimizerWorker()
    },
    []
  )

  function select(next: File[]) {
    if (active.current) return
    setOutcomes([])
    if (next.length === 1 && !isSupportedPngFile(next[0]!)) {
      setFiles([])
      setSelectionError(messages.invalidFileTypeError)
      return
    }
    setFiles(next)
    setSelectionError("")
  }

  function stop() {
    active.current?.abort()
    terminatePngOptimizerWorker()
  }

  async function handleOptimize() {
    if (active.current || !files.length) return
    const controller = new AbortController()
    const { signal } = controller
    active.current = controller
    setIsOptimizing(true)
    setOutcomes([])
    const completed: Outcome[] = []

    try {
      for (const file of files) {
        try {
          const result = await optimizePngFile(file, options, signal)
          if (signal.aborted) break
          completed.push({ result })
        } catch (error) {
          if (signal.aborted) break
          completed.push({ error: resolveErrorMessage(error, messages) })
        }
        setOutcomes([...completed])
      }
    } finally {
      if (active.current === controller) {
        active.current = null
        setIsOptimizing(false)
      }
    }
  }

  const first = files.length === 1 ? outcomes[0] : undefined
  const result = first && "result" in first ? first.result : null
  const error = first && "error" in first ? first.error : selectionError

  return (
    <div className="flex flex-col gap-6">
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <UploadCard
          files={files}
          isOptimizing={isOptimizing}
          messages={messages}
          onFilesSelected={select}
          onOptimize={() => void handleOptimize()}
          onStop={stop}
        />

        <OptionsCard
          isOptimizing={isOptimizing}
          messages={messages}
          onOptionsChange={(nextOptions) => {
            setOptions(normalizePngOptimizerOptions(nextOptions))
            setOutcomes([])
          }}
          options={options}
        />
      </div>

      {error ? (
        <Alert role="alert" variant="destructive">
          <TriangleAlert aria-hidden="true" />
          <AlertTitle>{messages.errorTitle}</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      {files.length > 1 ? (
        <BatchResults
          files={files}
          outcomes={outcomes}
          busy={isOptimizing}
          m={messages}
        />
      ) : (
        <ResultsCard
          isOptimizing={isOptimizing}
          messages={messages}
          result={result}
        />
      )}
    </div>
  )
}

export default PngOptimizerClient
