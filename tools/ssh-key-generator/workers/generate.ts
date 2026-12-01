import type { KeygenReply } from "../client/keygen-worker"
import {
  generateSshKeyPair,
  type SshKeyGenerationOptions,
} from "../core/ssh-keygen"

self.onmessage = async ({ data }: MessageEvent<SshKeyGenerationOptions>) => {
  let reply: KeygenReply
  try {
    reply = { result: await generateSshKeyPair(data) }
  } catch (error) {
    reply = {
      error: error instanceof Error ? error.message : "KEY_GENERATION_FAILED",
    }
  }
  self.postMessage(reply)
}
