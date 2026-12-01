export function readPointFile<T>(
  worker: Worker,
  file: File,
  signal: AbortSignal
) {
  let abort: () => void
  return new Promise<T>((resolve, reject) => {
    abort = () => reject(signal.reason)
    signal.addEventListener("abort", abort, { once: true })
    worker.onmessage = ({ data }: MessageEvent<T | null>) => {
      if (data) resolve(data)
      else reject(new Error("Invalid point cloud"))
    }
    worker.onmessageerror = () =>
      reject(new Error("Invalid point cloud reader response"))
    worker.onerror = (event) => {
      event.preventDefault()
      reject(event.error ?? new Error(event.message))
    }
    worker.postMessage(file)
  }).finally(() => {
    signal.removeEventListener("abort", abort)
    worker.terminate()
  })
}
