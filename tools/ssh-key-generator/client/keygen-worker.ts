import type { SshKeyGenerationOptions, SshKeyPair } from "../core/ssh-keygen"

type KeygenReply = { result: SshKeyPair } | { error: string }

function generateKeyPairInWorker(options: SshKeyGenerationOptions) {
  return new Promise<SshKeyPair>((resolve, reject) => {
    const worker = new Worker(
      new URL("../workers/generate.ts", import.meta.url),
      {
        type: "module",
      }
    )

    worker.onmessage = ({ data }: MessageEvent<KeygenReply>) => {
      worker.terminate()
      if ("result" in data) {
        resolve(data.result)
      } else {
        reject(new Error(data.error))
      }
    }
    worker.onerror = () => {
      worker.terminate()
      reject(new Error("KEY_GENERATION_FAILED"))
    }
    worker.postMessage(options)
  })
}

export { generateKeyPairInWorker }
export type { KeygenReply }
