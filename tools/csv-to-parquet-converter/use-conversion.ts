import { useEffect, useRef, useState } from "react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Kind, Options, Preview, Request, Response } from "./types"

type State = {
  preview: Preview | null
  kinds: Kind[]
  status: "reading" | "readError" | "writing" | "writeError" | "ready" | null
}

const initial: State = { preview: null, kinds: [], status: "reading" }

export function useConversion(file: File, options: Options) {
  const [state, setState] = useState(initial)
  const active = useRef<Worker | null>(null)

  useEffect(() => {
    setState(initial)
    const worker = new Worker(
      new URL("./converter.worker.ts", import.meta.url),
      { type: "module" }
    )
    active.current = worker

    worker.onmessage = ({ data }: MessageEvent<Response>) => {
      if (active.current !== worker) return
      if (data.type === "preview") {
        setState({
          preview: data.preview,
          kinds: data.preview.columns.map(({ suggested }) => suggested),
          status: null,
        })
      } else if (data.type === "written") {
        const blob = new Blob([data.buffer], {
          type: "application/vnd.apache.parquet",
        })
        downloadBlob(
          blob,
          `${file.name.replace(/\.[^.]+$/, "") || "data"}.parquet`
        )
        setState((current) => ({ ...current, status: "ready" }))
      } else {
        setState((current) => ({ ...current, status: data.error }))
      }
    }
    worker.onerror = () => {
      if (active.current === worker) {
        active.current = null
        worker.terminate()
        setState({ ...initial, status: "readError" })
      }
    }
    worker.postMessage({ type: "read", file, options } satisfies Request)

    return () => {
      active.current = null
      worker.terminate()
    }
  }, [file, options])

  function setKind(index: number, kind: Kind) {
    setState((current) => ({
      ...current,
      kinds: current.kinds.map((value, position) =>
        position === index ? kind : value
      ),
      status: null,
    }))
  }

  function download() {
    active.current?.postMessage({
      type: "write",
      kinds: state.kinds,
    } satisfies Request)
    setState((current) => ({ ...current, status: "writing" }))
  }

  return { ...state, setKind, download }
}
