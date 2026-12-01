import { convertJsonlToCsv, type ConversionOptions } from "./core/convert"

self.onmessage = (
  event: MessageEvent<{ source: string; options: ConversionOptions }>
) => {
  const { source, options } = event.data
  self.postMessage(convertJsonlToCsv(source, options))
}
