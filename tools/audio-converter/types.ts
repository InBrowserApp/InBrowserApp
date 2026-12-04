import type english from "./messages/en.json"

export type Messages = typeof english
export type Item = { id: number; file: File; result?: File | null }
export type Job = { kind: "convert"; id?: number } | { kind: "zip" }
export type Notice = "converted" | "conversionFailed" | "zipFailed"
