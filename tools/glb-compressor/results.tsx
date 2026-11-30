import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import type { CompressionResult } from "./types"
import type Messages from "./messages/en.json"

function formatBytes(bytes: number, lang: string) {
  const divisor = bytes >= 1e6 ? 1e6 : bytes >= 1e3 ? 1e3 : 1
  const unit =
    divisor === 1e6 ? "megabyte" : divisor === 1e3 ? "kilobyte" : "byte"
  return new Intl.NumberFormat(lang, {
    style: "unit",
    unit,
    maximumFractionDigits: 2,
  }).format(bytes / divisor)
}

export function Results({
  file,
  result,
  lang,
  messages: m,
}: {
  file: File
  result?: Extract<CompressionResult, { kind: "ready" }>
  lang: string
  messages: typeof Messages
}) {
  const number = new Intl.NumberFormat(lang)
  const percent =
    result &&
    new Intl.NumberFormat(lang, {
      style: "percent",
      maximumSignificantDigits: 3,
    }).format(1 - result.blob.size / file.size)
  const stem = file.name.replace(/\.glb$/i, "") || "model"
  return (
    <div className="grid min-w-0 content-start gap-3 rounded-lg border p-4">
      <dl className="grid gap-2 text-sm">
        <div className="flex flex-wrap justify-between gap-x-3 gap-y-1">
          <dt className="text-muted-foreground">{m.original}</dt>
          <dd className="font-medium tabular-nums">
            <bdi>{formatBytes(file.size, lang)}</bdi>
          </dd>
        </div>
        {result && (
          <div className="flex flex-wrap justify-between gap-x-3 gap-y-1">
            <dt className="text-muted-foreground">{m.compressed}</dt>
            <dd className="font-medium tabular-nums">
              <bdi>{formatBytes(result.blob.size, lang)}</bdi>
            </dd>
          </div>
        )}
      </dl>
      {result && (
        <>
          <p className="border-t pt-3 text-xl font-medium tabular-nums">
            {m.saved.replace("{percent}", () => percent!)}
          </p>
          <dl className="grid gap-1.5 text-sm">
            {result.geometry > 0 && (
              <div className="flex flex-wrap justify-between gap-x-3 gap-y-1">
                <dt className="text-muted-foreground">{m.geometryCount}</dt>
                <dd>{number.format(result.geometry)}</dd>
              </div>
            )}
            {result.textures > 0 && (
              <div className="flex flex-wrap justify-between gap-x-3 gap-y-1">
                <dt className="text-muted-foreground">{m.textureCount}</dt>
                <dd>{number.format(result.textures)}</dd>
              </div>
            )}
          </dl>
          <DocumentDownload
            file={result.blob}
            filename={`${stem}-compressed.glb`}
            label={m.download}
          />
          <p className="text-xs text-muted-foreground">{m.compatibility}</p>
          <div className="grid gap-0.5 text-xs" dir="ltr">
            {result.extensions.map((extension) => (
              <code key={extension} className="wrap-anywhere">
                {extension}
              </code>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
