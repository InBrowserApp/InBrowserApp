export async function convertDwg(
  file: File,
  signal: AbortSignal
): Promise<File> {
  signal.throwIfAborted()
  const worker = new Worker(new URL("./convert.worker.ts", import.meta.url), {
    type: "module",
  })
  let abort!: () => void
  try {
    const data = await new Promise<ArrayBuffer>((resolve, reject) => {
      abort = () => reject(signal.reason)
      signal.addEventListener("abort", abort, { once: true })
      worker.onmessage = ({ data }: MessageEvent<ArrayBuffer | null>) => {
        if (data) resolve(data)
        else reject(new Error("DWG conversion failed"))
      }
      worker.onmessageerror = () => reject(new Error("Invalid DWG response"))
      worker.onerror = (event) => {
        event.preventDefault()
        reject(event.error ?? new Error(event.message))
      }
      worker.postMessage(file)
    })
    const name = file.name.replace(/\.dwg$/i, "") || "drawing"
    return new File([data], `${name}.dxf`, { type: "application/dxf" })
  } finally {
    signal.removeEventListener("abort", abort)
    worker.terminate()
  }
}
