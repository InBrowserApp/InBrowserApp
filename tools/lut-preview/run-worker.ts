import type { Reply, Request } from "./lut.worker"

export function runWorker(
  request: Request,
  receive: (reply: Reply) => void,
  transfer: Transferable[] = []
) {
  let worker: Worker | undefined
  function stop() {
    worker?.terminate()
    worker = undefined
  }
  function finish(reply: Reply) {
    stop()
    receive(reply)
  }
  function fail() {
    finish({ type: "error", code: "previewError" })
  }

  try {
    worker = new Worker(new URL("./lut.worker.ts", import.meta.url), {
      type: "module",
    })
    worker.onmessage = ({ data }: MessageEvent<Reply>) => finish(data)
    worker.onerror = fail
    worker.onmessageerror = fail
    worker.postMessage(request, transfer)
  } catch {
    fail()
  }
  return stop
}
