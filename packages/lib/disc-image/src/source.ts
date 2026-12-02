export const SECTOR_SIZE = 2048

export type DiscSource = {
  size: number
  read: (offset: number, size: number) => Promise<Uint8Array<ArrayBuffer>>
  blob: (offset: number, size: number) => Promise<Blob>
}

export type DiscFile = {
  name: string
  size: number
  kind: "file"
  download: () => Promise<Blob>
}

export type DiscFolder = {
  name: string
  kind: "folder"
  list: () => Promise<DiscEntry[]>
}

export type DiscEntry = DiscFile | DiscFolder
export type DiscVolume = { label: string; root: DiscFolder }

export type DiscErrorCode =
  | "invalidImage"
  | "unsupportedFilesystem"
  | "unsupportedIsz"

export class DiscError extends Error {
  constructor(readonly code: DiscErrorCode) {
    super(code)
  }
}

export function checkRange(total: number, offset: number, size: number) {
  if (
    !Number.isSafeInteger(offset) ||
    !Number.isSafeInteger(size) ||
    offset < 0 ||
    size < 0 ||
    offset + size > total
  ) {
    throw new DiscError("invalidImage")
  }
}

export function blobSource(file: Blob): DiscSource {
  function slice(offset: number, size: number) {
    checkRange(file.size, offset, size)
    return file.slice(offset, offset + size)
  }
  return {
    size: file.size,
    async read(offset, size) {
      return new Uint8Array(await slice(offset, size).arrayBuffer())
    },
    async blob(offset, size) {
      return slice(offset, size)
    },
  }
}

export function dataView(bytes: Uint8Array) {
  return new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
}

export const utf8 = new TextDecoder()
export const utf16be = new TextDecoder("utf-16be", { ignoreBOM: true })
