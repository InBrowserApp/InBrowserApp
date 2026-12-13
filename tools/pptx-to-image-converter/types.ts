import type en from "./messages/en.json"

export type Messages = typeof en

export type ExportMessages = Pick<
  Messages,
  | "cancel"
  | "current"
  | "download"
  | "downloadError"
  | "downloadZip"
  | "exporting"
  | "first"
  | "format"
  | "last"
  | "loading"
  | "next"
  | "page"
  | "pageCount"
  | "preview"
  | "previous"
  | "range"
  | "rangeError"
  | "scale"
  | "scope"
  | "unsupported"
  | "whole"
>
