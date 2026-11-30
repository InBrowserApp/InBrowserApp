import type en from "./messages/en.json"
import type { EpubCheckResult } from "@likecoin/epubcheck-ts"

export type Messages = typeof en
export type Validation = { report: EpubCheckResult; engineVersion: string }
export type WorkerReply = Validation | "failed"
