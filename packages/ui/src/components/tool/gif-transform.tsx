import { useEffect, useRef, useState } from "react"
import type { Reply, Request } from "@workspace/raster-image/gif-transform"
import type { Source as Info } from "@workspace/raster-image/gif-size"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Film, LoaderCircle } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
type Source = Extract<Reply, { kind: "source" }> & { file: File }
type Labels = Record<
  | "chooseFile"
  | "changeFile"
  | "dropHint"
  | "privacy"
  | "reading"
  | "working"
  | "cancel"
  | "invalid"
  | "limit"
  | "failed",
  string
>
export function useGifTransform(m: Labels, onSource: (info: Info) => void) {
  const preview = useRef<HTMLDivElement>(null)
  const worker = useRef<Worker | null>(null)
  const [source, setSource] = useState<Source>()
  const [result, setResult] = useState<Extract<Reply, { kind: "result" }>>()
  const [status, setStatus] = useState<
    "reading" | "working" | "invalid" | "failed" | "limit"
  >()
  const url = useObjectUrl(source?.poster ?? null)
  const busy = status === "reading" || status === "working"
  function stop() {
    worker.current?.terminate()
    worker.current = null
  }
  useEffect(() => stop, [])
  useEffect(() => {
    if (result) preview.current!.scrollIntoView({ block: "nearest" })
  }, [result])
  function run(request: Request) {
    stop()
    setStatus(request.size ? "working" : "reading")
    try {
      const job = new Worker(new URL("./gif-worker.ts", import.meta.url), {
        type: "module",
      })
      worker.current = job
      function finish(reply: Reply) {
        if (worker.current !== job) return
        stop()
        if (reply.kind === "source") {
          setSource({ ...reply, file: request.file })
          onSource(reply.info)
          setResult(undefined)
        } else if (reply.kind === "result") setResult(reply)
        else {
          setStatus(reply.kind)
          return
        }
        setStatus(undefined)
      }
      job.onmessage = ({ data }: MessageEvent<Reply>) => finish(data)
      job.onerror = job.onmessageerror = () => finish({ kind: "failed" })
      job.postMessage(request)
    } catch {
      stop()
      setStatus("failed")
    }
  }
  function clearResult() {
    setResult(undefined)
    setStatus(undefined)
  }
  const picker = (
    <>
      <FileDropPicker
        name={source?.file.name ?? ""}
        compactName
        labels={m}
        icon={Film}
        formats="GIF"
        accept=".gif,image/gif"
        onFile={(file) => run({ file })}
      />
      {busy ? (
        <div className="flex flex-wrap items-center gap-2">
          <span role="status" className="flex items-center gap-2 text-sm">
            <LoaderCircle className="size-4 animate-spin" />
            {m[status]}
          </span>
          <Button
            variant="outline"
            onClick={() => {
              stop()
              setStatus(undefined)
            }}
          >
            {m.cancel}
          </Button>
        </div>
      ) : (
        status && (
          <p role="alert" className="text-sm text-destructive">
            {m[status]}
          </p>
        )
      )}
    </>
  )
  return { source, result, url, preview, busy, clearResult, run, picker }
}
