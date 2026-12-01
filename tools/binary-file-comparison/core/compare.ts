type Difference = Readonly<{
  offset: number
  first: number | null
  second: number | null
}>

export type Comparison = Readonly<{
  count: number
  differences: readonly Difference[]
}>

const CHUNK_SIZE = 2 * 1024 * 1024
const PREVIEW_LIMIT = 64

export async function compareFiles(
  first: Blob,
  second: Blob,
  signal: AbortSignal,
  onProgress: (percent: number) => void
): Promise<Comparison> {
  signal.throwIfAborted()
  const overlap = Math.min(first.size, second.size)
  const tailSize = Math.abs(first.size - second.size)
  const differences: Difference[] = []
  let count = tailSize
  let progress = 0

  for (let start = 0; start < overlap; start += CHUNK_SIZE) {
    const end = Math.min(start + CHUNK_SIZE, overlap)
    const [firstBuffer, secondBuffer] = await Promise.all([
      first.slice(start, end).arrayBuffer(),
      second.slice(start, end).arrayBuffer(),
    ])
    signal.throwIfAborted()

    const firstBytes = new Uint8Array(firstBuffer)
    const secondBytes = new Uint8Array(secondBuffer)
    for (let index = 0; index < firstBytes.length; index++) {
      const a = firstBytes[index]!
      const b = secondBytes[index]!
      if (a === b) continue
      count++
      if (differences.length < PREVIEW_LIMIT) {
        differences.push({ offset: start + index, first: a, second: b })
      }
    }

    const percent = Math.floor((end / overlap) * 99)
    if (percent > progress) {
      progress = percent
      onProgress(percent)
    }
  }

  const tailPreview = Math.min(tailSize, PREVIEW_LIMIT - differences.length)
  if (tailPreview > 0) {
    const firstIsLonger = first.size > second.size
    const longer = firstIsLonger ? first : second
    const tail = new Uint8Array(
      await longer.slice(overlap, overlap + tailPreview).arrayBuffer()
    )
    signal.throwIfAborted()
    for (const [index, byte] of tail.entries()) {
      differences.push({
        offset: overlap + index,
        first: firstIsLonger ? byte : null,
        second: firstIsLonger ? null : byte,
      })
    }
  }

  onProgress(100)
  return { count, differences }
}
