import { BlobReader, BlobWriter, ZipWriter } from "@zip.js/zip.js"

type ZipFile = { filename: string; file: Blob }

export async function createZip(
  files: Iterable<ZipFile> | AsyncIterable<ZipFile>,
  signal?: AbortSignal
): Promise<Blob> {
  signal?.throwIfAborted()
  const writer = new ZipWriter(new BlobWriter("application/zip"), {
    level: 0,
    useWebWorkers: false,
    signal,
  })
  for await (const item of files) {
    signal?.throwIfAborted()
    await writer.add(item.filename, new BlobReader(item.file))
  }
  signal?.throwIfAborted()
  const result = await writer.close()
  signal?.throwIfAborted()
  return result
}
