export async function wasmStream(
  source: ReadableStream<Uint8Array<ArrayBuffer>>
) {
  // Some static hosts serve .gz assets with Content-Encoding, in which case
  // Fetch already returned decoded bytes. Check the stream itself.
  const [body, probe] = source.tee()
  const reader = probe.getReader()
  const prefix: number[] = []
  try {
    while (prefix.length < 2) {
      const { value, done } = await reader.read()
      if (done) break
      prefix.push(...value.subarray(0, 2 - prefix.length))
    }
  } finally {
    // Cancellation may wait for the other branch, which we consume next.
    void reader.cancel().catch(() => {})
  }
  return prefix[0] === 0x1f && prefix[1] === 0x8b
    ? body.pipeThrough(new DecompressionStream("gzip"))
    : body
}
