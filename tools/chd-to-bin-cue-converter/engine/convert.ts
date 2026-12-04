import workerUrl from "./vendor/chdman-worker.js?url"
import wasmUrl from "./vendor/chdman.wasm?url"

type Output = { name: string; blob: Blob }

type Response =
  | { type: "done"; code: number; outputs: Output[] }
  | { type: "fatal" | "stage-request" }
  | { type: "progress" | "notice" | "log" }

function outputStem(name: string) {
  const stem = name
    .replace(/\.chd$/i, "")
    // oxlint-disable-next-line no-control-regex -- Clean the name for CUE syntax and local filesystems.
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, "_")
    .replace(/^[. ]+|[. ]+$/g, "")
  return /^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/i.test(stem)
    ? `_${stem}`
    : stem || "disc"
}

export async function convertChd(
  file: File,
  signal: AbortSignal
): Promise<[File, File]> {
  signal.throwIfAborted()
  const response = await fetch(wasmUrl, { signal })
  if (!response.ok) throw new Error("Could not load chdman.")
  const wasmBytes = await response.arrayBuffer()
  signal.throwIfAborted()

  const stem = outputStem(file.name)
  const binName = stem + ".bin"
  const cueName = stem + ".cue"
  const worker = new Worker(workerUrl)
  let abort: () => void
  try {
    const outputs = await new Promise<Output[]>((resolve, reject) => {
      const fail = () =>
        reject(new Error("Could not extract a CD from this CHD."))
      abort = () => reject(signal.reason)
      signal.addEventListener("abort", abort, { once: true })
      worker.onerror = worker.onmessageerror = fail
      worker.onmessage = ({ data }: MessageEvent<Response>) => {
        // A staging request means the worker could not read the selected Blob.
        if (data.type === "fatal" || data.type === "stage-request") fail()
        if (data.type === "done") {
          if (data.code === 0) resolve(data.outputs)
          else fail()
        }
      }
      worker.postMessage(
        {
          type: "run",
          outMode: "mem",
          wasmBytes,
          inputs: [{ name: "source.chd", blob: file }],
          args: [
            "extractcd",
            "-i",
            "/in/source.chd",
            "-o",
            `./${cueName}`,
            "-ob",
            `./${binName}`,
          ],
        },
        [wasmBytes]
      )
    })
    const bin = outputs.find(({ name }) => name === binName)?.blob
    const cue = outputs.find(({ name }) => name === cueName)?.blob
    if (!bin?.size || !cue?.size)
      throw new Error("The BIN/CUE pair is incomplete.")
    return [
      new File([bin], binName, { type: "application/octet-stream" }),
      new File([cue], cueName, { type: "text/plain" }),
    ]
  } finally {
    worker.terminate()
    signal.removeEventListener("abort", abort!)
  }
}
