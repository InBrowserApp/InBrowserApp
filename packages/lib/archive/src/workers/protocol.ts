import type { ExtendedArchiveFormat } from "../core/formats"
import type { ArchiveEntry, ArchiveErrorCode } from "../core/types"
import type { ZipRecovery } from "./zip-recovery"

type ArchiveRequest = { id: number } & (
  | {
      type: "open"
      file: File
      format: ExtendedArchiveFormat
      preservePaths?: boolean
    }
  | { type: "recover-zip"; file: File }
  | { type: "extract"; index: number; path: string; keepOpen?: boolean }
)

type ArchiveListing = {
  entries: ArchiveEntry[]
  tarWrapped: boolean
}

type ArchiveResponse = { id: number } & (
  | { type: "opened"; listing: ArchiveListing }
  | { type: "recovered-zip"; recovery: ZipRecovery }
  | { type: "extracted"; blob: Blob }
  | { type: "error"; code: ArchiveErrorCode; message: string }
)

export type { ArchiveListing, ArchiveRequest, ArchiveResponse }
