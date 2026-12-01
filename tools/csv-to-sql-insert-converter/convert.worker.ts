import { convertCsvToSql, type Options } from "./core/convert"

self.onmessage = ({
  data,
}: MessageEvent<{ source: string; options: Options }>) => {
  self.postMessage(convertCsvToSql(data.source, data.options))
}
