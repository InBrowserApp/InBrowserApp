import { convertCsvToSql, type Options } from "./core/convert"

self.onmessage = ({
  data,
}: MessageEvent<{ source: string; options: Options; filename: string }>) => {
  self.postMessage(convertCsvToSql(data.source, data.options, data.filename))
}
