import type { TableRequest } from "@workspace/record-csv/preview"
import { convert } from "./core/convert"

self.onmessage = ({ data }: MessageEvent<TableRequest>) =>
  self.postMessage(convert(data))
